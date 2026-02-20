import { SiX, SiFacebook, SiInstagram } from 'react-icons/si';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'smart-grama'
  );

  return (
    <footer className="bg-gradient-to-r from-green via-white to-saffron border-t-4 border-saffron mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-lg font-bold text-green mb-3">Smart Grama Platform</h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              Digitally connecting citizens and panchayat for sustainable development. Building a
              greener, cleaner, and more sustainable future together.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-green mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>
                <a href="/" className="hover:text-saffron transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/complaints" className="hover:text-saffron transition-colors">
                  Report Issue
                </a>
              </li>
              <li>
                <a href="/trees" className="hover:text-saffron transition-colors">
                  Tree Plantation
                </a>
              </li>
              <li>
                <a href="/water" className="hover:text-saffron transition-colors">
                  Rainwater Harvesting
                </a>
              </li>
              <li>
                <a href="/solar" className="hover:text-saffron transition-colors">
                  Solar Scheme
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold text-green mb-3">Contact Us</h3>
            <div className="text-sm text-gray-700 space-y-2">
              <p>Panchayat Office</p>
              <p>Village Center, District</p>
              <p>Phone: +91 1234567890</p>
              <p>Email: info@smartgrama.gov.in</p>
            </div>
            <div className="flex gap-3 mt-4">
              <a
                href="#"
                className="text-gray-700 hover:text-saffron transition-colors"
                aria-label="Facebook"
              >
                <SiFacebook size={20} />
              </a>
              <a
                href="#"
                className="text-gray-700 hover:text-saffron transition-colors"
                aria-label="X (Twitter)"
              >
                <SiX size={20} />
              </a>
              <a
                href="#"
                className="text-gray-700 hover:text-saffron transition-colors"
                aria-label="Instagram"
              >
                <SiInstagram size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-300 mt-6 pt-6 text-center text-sm text-gray-600">
          <p>
            © {currentYear} Smart Grama Platform. All rights reserved. | Built with ❤️ using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-saffron hover:underline font-medium"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
