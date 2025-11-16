export interface Ride {
  id: string
  driverId: string
  pickupLat: number
  pickupLng: number
  dropLat: number
  dropLng: number
  pickupLocation: string
  dropLocation: string
  availableSeats: number
  fare: number
  departureTime: string
}

export interface PassengerRequest {
  id: string
  passengerId: string
  pickupLat: number
  pickupLng: number
  dropLat: number
  dropLng: number
  pickupLocation: string
  dropLocation: string
  preferredSeats: number
  maxFare: number
  requestTime: string
}

export interface MatchResult {
  rideId: string
  driverId: string
  matchType: "direct" | "partial" | "multi_leg"
  matchScore: number // 0-100, higher is better
  distanceDeviation: number // in km
  estimatedFare: number
  pickupPoint: { lat: number; lng: number }
  dropPoint: { lat: number; lng: number }
  reason: string
}

/**
 * Calculate distance between two coordinates using Haversine formula
 */
function calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371 // Earth's radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180
  const dLng = ((lng2 - lng1) * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) * Math.sin(dLng / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

/**
 * Check if point is on route (between pickup and drop)
 */
function isPointOnRoute(
  pickupLat: number,
  pickupLng: number,
  dropLat: number,
  dropLng: number,
  pointLat: number,
  pointLng: number,
  tolerance = 2, // 2km tolerance
): boolean {
  const directDistance = calculateDistance(pickupLat, pickupLng, dropLat, dropLng)
  const pickupToPoint = calculateDistance(pickupLat, pickupLng, pointLat, pointLng)
  const pointToDrop = calculateDistance(pointLat, pointLng, dropLat, dropLng)

  // Point is on route if: pickupToPoint + pointToDrop ≈ directDistance
  const deviation = Math.abs(pickupToPoint + pointToDrop - directDistance)
  return deviation <= tolerance
}

/**
 * Direct match: Same source and destination
 */
function findDirectMatch(passengerRequest: PassengerRequest, availableRides: Ride[]): MatchResult | null {
  const tolerance = 0.5 // 500 meters

  for (const ride of availableRides) {
    const pickupMatch =
      calculateDistance(passengerRequest.pickupLat, passengerRequest.pickupLng, ride.pickupLat, ride.pickupLng) <=
      tolerance

    const dropMatch =
      calculateDistance(passengerRequest.dropLat, passengerRequest.dropLng, ride.dropLat, ride.dropLng) <= tolerance

    if (pickupMatch && dropMatch && ride.availableSeats >= passengerRequest.preferredSeats) {
      const matchScore = 100 // Perfect match

      return {
        rideId: ride.id,
        driverId: ride.driverId,
        matchType: "direct",
        matchScore,
        distanceDeviation: 0,
        estimatedFare: ride.fare,
        pickupPoint: { lat: ride.pickupLat, lng: ride.pickupLng },
        dropPoint: { lat: ride.dropLat, lng: ride.dropLng },
        reason: "Direct match - Same pickup and drop location",
      }
    }
  }

  return null
}

/**
 * Partial match: Passenger location is on driver's route
 */
function findPartialMatch(passengerRequest: PassengerRequest, availableRides: Ride[]): MatchResult | null {
  const tolerance = 2 // 2km tolerance for being on route

  for (const ride of availableRides) {
    // Check if passenger pickup is on driver's route
    const pickupOnRoute = isPointOnRoute(
      ride.pickupLat,
      ride.pickupLng,
      ride.dropLat,
      ride.dropLng,
      passengerRequest.pickupLat,
      passengerRequest.pickupLng,
      tolerance,
    )

    // Check if passenger drop is on driver's route
    const dropOnRoute = isPointOnRoute(
      ride.pickupLat,
      ride.pickupLng,
      ride.dropLat,
      ride.dropLng,
      passengerRequest.dropLat,
      passengerRequest.dropLng,
      tolerance,
    )

    if (
      pickupOnRoute &&
      dropOnRoute &&
      ride.availableSeats >= passengerRequest.preferredSeats &&
      ride.fare <= passengerRequest.maxFare * 1.2 // Allow 20% flexibility
    ) {
      const distanceDeviation = calculateDistance(
        passengerRequest.pickupLat,
        passengerRequest.pickupLng,
        ride.pickupLat,
        ride.pickupLng,
      )

      // Calculate match score based on deviation
      const deviationPenalty = Math.max(0, 30 - distanceDeviation * 5)
      const matchScore = Math.round(70 + deviationPenalty)

      return {
        rideId: ride.id,
        driverId: ride.driverId,
        matchType: "partial",
        matchScore,
        distanceDeviation: Math.round(distanceDeviation * 10) / 10,
        estimatedFare: Math.round(ride.fare * 0.85), // Discount for partial ride
        pickupPoint: { lat: passengerRequest.pickupLat, lng: passengerRequest.pickupLng },
        dropPoint: { lat: passengerRequest.dropLat, lng: passengerRequest.dropLng },
        reason: `Partial match - Passenger location on driver's route (${Math.round(distanceDeviation * 10) / 10}km deviation)`,
      }
    }
  }

  return null
}

/**
 * Multi-leg match: Use multiple rides to reach destination
 */
function findMultiLegMatch(passengerRequest: PassengerRequest, availableRides: Ride[]): MatchResult | null {
  // Find first ride that takes passenger closer to destination
  for (const ride1 of availableRides) {
    const distanceToRide1Drop = calculateDistance(
      passengerRequest.pickupLat,
      passengerRequest.pickupLng,
      ride1.dropLat,
      ride1.dropLng,
    )

    const distanceFromRide1DropToDest = calculateDistance(
      ride1.dropLat,
      ride1.dropLng,
      passengerRequest.dropLat,
      passengerRequest.dropLng,
    )

    const totalDistance =
      calculateDistance(
        passengerRequest.pickupLat,
        passengerRequest.pickupLng,
        passengerRequest.dropLat,
        passengerRequest.dropLng,
      ) || 1

    // Check if ride1 gets passenger at least 40% closer to destination
    if (distanceFromRide1DropToDest < totalDistance * 0.6 && ride1.availableSeats >= passengerRequest.preferredSeats) {
      const matchScore = 50 // Lower score than direct/partial matches

      return {
        rideId: ride1.id,
        driverId: ride1.driverId,
        matchType: "multi_leg",
        matchScore,
        distanceDeviation: Math.round(distanceFromRide1DropToDest * 10) / 10,
        estimatedFare: Math.round((ride1.fare * distanceToRide1Drop) / (totalDistance || 1)),
        pickupPoint: { lat: ride1.pickupLat, lng: ride1.pickupLng },
        dropPoint: { lat: ride1.dropLat, lng: ride1.dropLng },
        reason: `Multi-leg match - First leg gets you closer to destination`,
      }
    }
  }

  return null
}

/**
 * Main matching function - tries direct, then partial, then multi-leg
 */
export function findBestMatch(passengerRequest: PassengerRequest, availableRides: Ride[]): MatchResult | null {
  // Try direct match first (highest priority)
  let match = findDirectMatch(passengerRequest, availableRides)
  if (match) return match

  // Try partial match (medium priority)
  match = findPartialMatch(passengerRequest, availableRides)
  if (match) return match

  // Try multi-leg match (lowest priority)
  match = findMultiLegMatch(passengerRequest, availableRides)
  if (match) return match

  return null
}

/**
 * Find multiple matches ranked by score
 */
export function findTopMatches(passengerRequest: PassengerRequest, availableRides: Ride[], topN = 5): MatchResult[] {
  const matches: MatchResult[] = []

  // Find direct matches
  for (const ride of availableRides) {
    const directMatch = findDirectMatch(passengerRequest, [ride])
    if (directMatch) matches.push(directMatch)
  }

  // Find partial matches
  for (const ride of availableRides) {
    const partialMatch = findPartialMatch(passengerRequest, [ride])
    if (partialMatch) matches.push(partialMatch)
  }

  // Find multi-leg matches
  for (const ride of availableRides) {
    const multiLegMatch = findMultiLegMatch(passengerRequest, [ride])
    if (multiLegMatch) matches.push(multiLegMatch)
  }

  // Remove duplicates and sort by score
  const uniqueMatches = Array.from(new Map(matches.map((m) => [m.rideId, m])).values()).sort(
    (a, b) => b.matchScore - a.matchScore,
  )

  return uniqueMatches.slice(0, topN)
}
