export default function Footer() {
  return (
    <footer className="bg-white border-t border-border mt-12">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">
                DS
              </div>
              <span className="font-bold text-foreground">DriveSathi</span>
            </div>
            <p className="text-sm text-text-secondary">Share rides, save money, connect with drivers and passengers</p>
          </div>

          <div>
            <h3 className="font-bold text-foreground mb-4">For Drivers</h3>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Post a Ride
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Earnings
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Safety
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-foreground mb-4">For Passengers</h3>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Find Rides
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Support
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-foreground mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex items-center justify-between">
          <p className="text-sm text-text-secondary">© 2025 DriveSathi. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="text-text-secondary hover:text-primary transition-colors">
              Facebook
            </a>
            <a href="#" className="text-text-secondary hover:text-primary transition-colors">
              Twitter
            </a>
            <a href="#" className="text-text-secondary hover:text-primary transition-colors">
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
