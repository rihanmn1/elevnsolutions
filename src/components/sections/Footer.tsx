import { Link } from "react-router-dom";
import { Linkedin, Instagram, Twitter } from "lucide-react";
import elevnLogo from "@/assets/elevn-logo-2.png";

const Footer = () => (
  <footer className="py-16 glass-nav border-t border-border">
    <div className="container mx-auto px-6">
      <div className="grid md:grid-cols-4 gap-12 mb-12">
        <div className="md:col-span-2">
          <Link to="/" className="flex items-center gap-3 mb-4">
            <img src={elevnLogo} alt="ELEVN" className="w-10 h-10 object-contain invert" />
            <span className="font-heading font-bold text-xl">ELEVN</span>
          </Link>
          <p className="text-grey mb-4">Elevate Beyond Limits</p>
          <p className="text-sm text-muted-foreground">Technology • Innovation • Trust</p>
        </div>
        <div>
          <h4 className="font-heading font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-grey">
            <li><Link to="/" className="hover:text-foreground transition-colors">Home</Link></li>
            <li><Link to="/services" className="hover:text-foreground transition-colors">Services</Link></li>
            <li><Link to="/work" className="hover:text-foreground transition-colors">Work</Link></li>
            <li><Link to="/contact" className="hover:text-foreground transition-colors">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-heading font-semibold mb-4">Connect</h4>
          <div className="flex gap-4">
            <a href="#" className="p-2 rounded-lg hover:bg-secondary transition-colors"><Linkedin className="w-5 h-5" /></a>
            <a href="#" className="p-2 rounded-lg hover:bg-secondary transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="p-2 rounded-lg hover:bg-secondary transition-colors"><Twitter className="w-5 h-5" /></a>
          </div>
        </div>
      </div>
      <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} ELEVN. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
