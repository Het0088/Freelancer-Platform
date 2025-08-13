import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#1e293b] text-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Platform Column */}
          <div>
            <h3 className="text-xl font-medium mb-4">Platform</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/features" className="text-[#60a5fa] hover:text-white transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-[#60a5fa] hover:text-white transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-[#60a5fa] hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Company Column */}
          <div>
            <h3 className="text-xl font-medium mb-4">Company</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-[#60a5fa] hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-[#60a5fa] hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-[#60a5fa] hover:text-white transition-colors">
                  Careers
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Legal Column */}
          <div>
            <h3 className="text-xl font-medium mb-4">Legal</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/privacy" className="text-[#60a5fa] hover:text-white transition-colors">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-[#60a5fa] hover:text-white transition-colors">
                  Terms
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="text-[#60a5fa] hover:text-white transition-colors">
                  Cookies
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Connect Column */}
          <div>
            <h3 className="text-xl font-medium mb-4">Connect</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/contact" className="text-[#60a5fa] hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-[#60a5fa] hover:text-white transition-colors">
                  Twitter
                </Link>
              </li>
              <li>
                <Link href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-[#60a5fa] hover:text-white transition-colors">
                  LinkedIn
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-700 text-center text-gray-400">
          <p>© {new Date().getFullYear()} Freelancer-Business Platform. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
} 