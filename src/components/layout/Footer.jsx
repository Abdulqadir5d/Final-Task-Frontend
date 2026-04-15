import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { FaGithub, FaTwitter, FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-20">
          {/* Brand */}
          <div className="col-span-2 space-y-6">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-[#d2e823] rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="text-black font-black text-2xl leading-none">M</span>
              </div>
              <span className="text-2xl font-black tracking-tighter">MiniLink.bio</span>
            </Link>
            <p className="text-gray-400 max-w-sm text-lg">
              The only link in bio trusted by 70M+ creators. Join the world's largest community of influencers.
            </p>
            <div className="flex gap-4">
              <SocialIcon icon={<FaTwitter size={20} />} />
              <SocialIcon icon={<FaInstagram size={20} />} />
              <SocialIcon icon={<FaLinkedin size={20} />} />
              <SocialIcon icon={<FaGithub size={20} />} />
              <SocialIcon icon={<FaYoutube size={20} />} />
            </div>
          </div>

          {/* Links Column 1 */}
          <div>
            <h4 className="font-black text-lg mb-6">Product</h4>
            <ul className="space-y-4 text-gray-400 font-medium">
              <li><FooterLink label="Templates" /></li>
              <li><FooterLink label="Pricing" /></li>
              <li><FooterLink label="Discover" /></li>
              <li><FooterLink label="Extension" /></li>
            </ul>
          </div>

          {/* Links Column 2 */}
          <div>
            <h4 className="font-black text-lg mb-6">Support</h4>
            <ul className="space-y-4 text-gray-400 font-medium">
              <li><FooterLink label="Help Center" /></li>
              <li><FooterLink label="Contact Us" /></li>
              <li><FooterLink label="System Status" /></li>
              <li><FooterLink label="Report Abuse" /></li>
            </ul>
          </div>

          {/* Links Column 3 */}
          <div>
            <h4 className="font-black text-lg mb-6">Legal</h4>
            <ul className="space-y-4 text-gray-400 font-medium">
              <li><FooterLink label="Privacy Policy" /></li>
              <li><FooterLink label="Terms of Service" /></li>
              <li><FooterLink label="Cookie Policy" /></li>
              <li><FooterLink label="Security" /></li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-500 text-sm font-bold uppercase tracking-widest">
          <div className="flex items-center gap-4">
             <span>© 2026 MiniLink.bio Inc.</span>
             <span className="flex items-center gap-2 opacity-50"><ExternalLink size={14} /> Made in NYC</span>
          </div>
          <p className="text-center md:text-right max-w-lg leading-relaxed opacity-40">
            MiniLink.bio is a product for growth, analytics, and social management. Some of the features may require a Pro account.
          </p>
        </div>
      </div>
    </footer>
  );
};

const FooterLink = ({ label }) => (
  <a href="#" className="hover:text-white transition-colors flex items-center gap-2">
    {label}
  </a>
);

const SocialIcon = ({ icon }) => (
  <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all">
    {icon}
  </a>
);

export default Footer;
