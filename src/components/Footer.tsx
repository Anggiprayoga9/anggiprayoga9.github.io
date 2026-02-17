import { Linkedin, Mail, Instagram } from "lucide-react";

export function Footer() {
  const to = "anggiprayoga86@gmail.com";
  const subject = encodeURIComponent("Kerja Sama Project");
  const body = encodeURIComponent(
    `Halo AGADEV, Saya tertarik untuk bekerja sama. Mohon informasinya, terima kasih.`
  );

  const links = {
    services: ["Web Development", "Mobile Apps", "UI/UX Design", "Consulting"],
    company: ["About Us", "Our Team", "Careers", "Contact"],
    resources: ["Blog", "Case Studies", "Documentation", "Support"],
  };

  const socials = [
    { icon: Instagram, href: "https://www.instagram.com/anggiprayoga9" },
    { icon: Linkedin, href: "#" },
    {
      icon: Mail,
      href: `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${body}`,
    },
  ];
  return (
    <footer className="relative border-t border-slate-100 bg-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-4 font-extrabold bg-gradient-to-r from-aga-red to-aga-gold bg-clip-text text-transparent">
              AGADEV
            </div>
            <p className="text-slate-600 mb-6">
              Building the future of web, one pixel at a time. Transform your
              digital presence with cutting-edge technology.
            </p>
            <div className="flex gap-4">
              {socials.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  className="p-2 bg-slate-50 border border-slate-100 rounded-lg hover:border-aga-red/50 hover:bg-aga-red/5 transition-all"
                >
                  <social.icon className="w-5 h-5 text-slate-500 hover:text-aga-red transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-2">
            <div>
              <h4 className="mb-4 text-slate-900 font-semibold">Services</h4>
              <ul className="space-y-3">
                {links.services.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-slate-500 hover:text-aga-red transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-slate-900 font-semibold">Company</h4>
              <ul className="space-y-3">
                {links.company.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-slate-500 hover:text-aga-red transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h4 className="mb-4 text-slate-900 font-semibold">Resources</h4>
              <ul className="space-y-3">
                {links.resources.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-slate-500 hover:text-aga-red transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500">© 2025 AGADEV. All rights reserved.</p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-slate-500 hover:text-aga-red transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-slate-500 hover:text-aga-red transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
