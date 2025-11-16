export interface FareDetails {
  baseFare: number
  distanceKm: number
  ratePerKm: number
  distanceFare: number
  totalFare: number
  pricePerSeat: number
  currency: string
}

export interface RouteDetails {
  pickupLocation: string
  dropLocation: string
  distance: number // in km
  estimatedTime: number // in minutes
  coordinates: {
    pickup: { lat: number; lng: number }
    drop: { lat: number; lng: number }
  }
}

// Constants for fare calculation
const FARE_CONSTANTS = {
  BASE_FARE: 50, // Base fare in rupees
  RATE_PER_KM: 15, // Rate per kilometer
  MINIMUM_FARE: 50,
  SURGE_MULTIPLIER: 1.0, // Can be adjusted based on demand
}

/**
 * Calculate fare based on distance
 * Formula: Total Fare = Base Fare + (Rate per Km × Distance)
 */
export function calculateFare(distance: number, passengers = 1): FareDetails {
  const baseFare = FARE_CONSTANTS.BASE_FARE
  const distanceFare = distance * FARE_CONSTANTS.RATE_PER_KM
  const subtotal = baseFare + distanceFare
  const totalFare = Math.max(subtotal, FARE_CONSTANTS.MINIMUM_FARE)
  const pricePerSeat = Math.round(totalFare / passengers)

  return {
    baseFare,
    distanceKm: distance,
    ratePerKm: FARE_CONSTANTS.RATE_PER_KM,
    distanceFare: Math.round(distanceFare),
    totalFare: Math.round(totalFare),
    pricePerSeat: Math.round(pricePerSeat),
    currency: "INR",
  }
}

/**
 * Calculate fare with surge pricing (for high demand times)
 */
export function calculateFareWithSurge(
  distance: number,
  passengers = 1,
  surgeFactor: number = FARE_CONSTANTS.SURGE_MULTIPLIER,
): FareDetails {
  const baseFare = Math.round(FARE_CONSTANTS.BASE_FARE * surgeFactor)
  const ratePerKm = Math.round(FARE_CONSTANTS.RATE_PER_KM * surgeFactor)
  const distanceFare = distance * ratePerKm
  const subtotal = baseFare + distanceFare
  const totalFare = Math.max(subtotal, FARE_CONSTANTS.MINIMUM_FARE)
  const pricePerSeat = Math.round(totalFare / passengers)

  return {
    baseFare,
    distanceKm: distance,
    ratePerKm,
    distanceFare: Math.round(distanceFare),
    totalFare: Math.round(totalFare),
    pricePerSeat: Math.round(pricePerSeat),
    currency: "INR",
  }
}

/**
 * Mock function to calculate distance using coordinates
 * In production, this would use Google Maps Distance Matrix API
 */
export async function calculateDistance(
  pickupLat: number,
  pickupLng: number,
  dropLat: number,
  dropLng: number,
): Promise<number> {
  const R = 6371 // Earth's radius in km
  const dLat = ((dropLat - pickupLat) * Math.PI) / 180
  const dLng = ((dropLng - pickupLng) * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((pickupLat * Math.PI) / 180) *
      Math.cos((dropLat * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c

  /*
  // const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/distance`, {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({
  //     pickupCoords: { lat: pickupLat, lng: pickupLng },
  //     dropCoords: { lat: dropLat, lng: dropLng },
  //   }),
  // });
  // const data = await response.json();
  // return data.distance;
  */
}

/**
 * Get route details including distance and estimated time
 */
export async function getRouteDetails(
  pickupLocation: string,
  dropLocation: string,
  pickupCoords: { lat: number; lng: number },
  dropCoords: { lat: number; lng: number },
): Promise<RouteDetails> {
  // Mock distance calculation
  const distance = await calculateDistance(pickupCoords.lat, pickupCoords.lng, dropCoords.lat, dropCoords.lng)

  // Estimate time: 2 minutes per km + 5 minutes base
  const estimatedTime = Math.round(distance * 2 + 5)

  return {
    pickupLocation,
    dropLocation,
    distance: Math.round(distance * 10) / 10, // Round to 1 decimal
    estimatedTime,
    coordinates: {
      pickup: pickupCoords,
      drop: dropCoords,
    },
  }

  /*
  // const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/routes`, {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({
  //     pickupLocation,
  //     dropLocation,
  //     pickupCoords,
  //     dropCoords,
  //   }),
  // });
  // const data = await response.json();
  // return data;
  */
}
