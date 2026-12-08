import Image from "next/image";

export function BrandPromiseSection() {
  return (
<section className="w-full bg-primary text-surface py-space-3xl">
            <div className="max-w-7xl mx-auto px-margin-mobile lg:px-margin">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-space-xl pb-space-2xl">
                <div className="lg:col-span-2">
                  <div className="mb-space-md">
                    <Image
                      alt="ISHAALYA Brand Logo"
                      className="h-10 w-auto object-contain filter brightness-0 invert"
                      height={40}
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAw3x7hrF0_Zfuhq_1zB55507Az5Y1Y8FIhRBEBSqcnus10kWJ7MZECnlSUu3K5OZEwODGgG1UsH6Jn_uTrSrQJXhJl55oE0VT9IeYa0qSHX8z49vX71Lbo-0i-D8m7ammKlLCSsb1TTOiqwgWGAzgnBjywwB9WjSCKwMzlkZHlefJ1YwzV18LtN8tJz-ROl5Cmg1WJtRwkWIlOe48C7iDIzOwr1z28oNTOsYgLkeE-DkDH2rm1wrJW"
                      width={240}
                    />
                    <span className="font-label-sm text-label-sm text-secondary-fixed uppercase tracking-[0.24em] block mt-1">
                      {"Unstitched Atelier"}
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-surface-variant leading-relaxed max-w-sm mb-space-md">
                    {
                      "\n            Curating India's finest unstitched textiles, pure zari weaves, and timeless regal suit sets designed for personal tailoring and understated heirloom luxury.\n          "
                    }
                  </p>
                  <div className="space-y-1 font-body-sm text-body-sm text-surface-variant">
                    <p className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-secondary-fixed text-sm">
                        {"location_on"}
                      </span>
                      <span>
                        {
                          "Atelier Flagship: 14 Heritage Lane, Civil Lines, Jaipur 302006"
                        }
                      </span>
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-secondary-fixed text-sm">
                        {"call"}
                      </span>
                      <span>{"VIP Concierge: +91 (0) 141 298 7411"}</span>
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="font-label-md text-label-md uppercase tracking-[0.16em] text-secondary-fixed mb-space-md font-semibold">
                    {"Shop"}
                  </h4>
                  <ul className="space-y-2.5 font-body-sm text-body-sm text-surface-variant">
                    <li>
                      <a
                        className="hover:text-surface transition-colors"
                        href="#collection"
                      >
                        {"All Products"}
                      </a>
                    </li>
                    <li>
                      <a
                        className="hover:text-surface transition-colors"
                        href="#collection"
                      >
                        {"Unstitched Suits"}
                      </a>
                    </li>
                    <li>
                      <a
                        className="hover:text-surface transition-colors"
                        href="#collection"
                      >
                        {"Suit Sets"}
                      </a>
                    </li>
                    <li>
                      <a
                        className="hover:text-surface transition-colors"
                        href="#collection"
                      >
                        {"Stitched Suits"}
                      </a>
                    </li>
                    <li>
                      <a
                        className="hover:text-surface transition-colors"
                        href="#collection"
                      >
                        {"New Arrivals"}
                      </a>
                    </li>
                    <li>
                      <a
                        className="hover:text-surface transition-colors"
                        href="#collection"
                      >
                        {"Best Sellers"}
                      </a>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-label-md text-label-md uppercase tracking-[0.16em] text-secondary-fixed mb-space-md font-semibold">
                    {"Customer Care"}
                  </h4>
                  <ul className="space-y-2.5 font-body-sm text-body-sm text-surface-variant">
                    <li>
                      <a
                        className="hover:text-surface transition-colors"
                        href="#"
                      >
                        {"Contact Us"}
                      </a>
                    </li>
                    <li>
                      <a
                        className="hover:text-surface transition-colors"
                        href="#"
                      >
                        {"Shipping & Delivery"}
                      </a>
                    </li>
                    <li>
                      <a
                        className="hover:text-surface transition-colors"
                        href="#"
                      >
                        {"Returns & Exchanges"}
                      </a>
                    </li>
                    <li>
                      <a
                        className="hover:text-surface transition-colors"
                        href="#"
                      >
                        {"Frequently Asked Questions"}
                      </a>
                    </li>
                    <li>
                      <a
                        className="hover:text-surface transition-colors"
                        href="#"
                      >
                        {"Track Your Order"}
                      </a>
                    </li>
                    <li>
                      <a
                        className="hover:text-surface transition-colors"
                        href="#"
                      >
                        {"Fabric Care Guide"}
                      </a>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-label-md text-label-md uppercase tracking-[0.16em] text-secondary-fixed mb-space-md font-semibold">
                    {"About ISHAALYA"}
                  </h4>
                  <ul className="space-y-2.5 font-body-sm text-body-sm text-surface-variant">
                    <li>
                      <a
                        className="hover:text-surface transition-colors"
                        href="#"
                      >
                        {"Our Heritage Story"}
                      </a>
                    </li>
                    <li>
                      <a
                        className="hover:text-surface transition-colors"
                        href="#"
                      >
                        {"Craftsmanship & Weavers"}
                      </a>
                    </li>
                    <li>
                      <a
                        className="hover:text-surface transition-colors"
                        href="#"
                      >
                        {"Sustainability Charter"}
                      </a>
                    </li>
                    <li>
                      <a
                        className="hover:text-surface transition-colors"
                        href="#"
                      >
                        {"The Atelier Journal"}
                      </a>
                    </li>
                    <li>
                      <a
                        className="hover:text-surface transition-colors"
                        href="#"
                      >
                        {"Press & Features"}
                      </a>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-label-md text-label-md uppercase tracking-[0.16em] text-secondary-fixed mb-space-md font-semibold">
                    {"Connect & Legal"}
                  </h4>
                  <ul className="space-y-2.5 font-body-sm text-body-sm text-surface-variant mb-space-md">
                    <li>
                      <a
                        className="hover:text-surface transition-colors"
                        href="#"
                      >
                        {"Privacy Policy"}
                      </a>
                    </li>
                    <li>
                      <a
                        className="hover:text-surface transition-colors"
                        href="#"
                      >
                        {"Terms of Service"}
                      </a>
                    </li>
                    <li>
                      <a
                        className="hover:text-surface transition-colors"
                        href="#"
                      >
                        {"Refund Charter"}
                      </a>
                    </li>
                  </ul>
                  <div className="flex items-center gap-3 text-secondary-fixed pt-2">
                    <a
                      aria-label="Instagram"
                      className="w-8 h-8 rounded-full bg-surface/10 flex items-center justify-center hover:bg-secondary hover:text-on-secondary transition-colors"
                      href="#"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        {"photo_camera"}
                      </span>
                    </a>
                    <a
                      aria-label="WhatsApp Concierge"
                      className="w-8 h-8 rounded-full bg-surface/10 flex items-center justify-center hover:bg-secondary hover:text-on-secondary transition-colors"
                      href="#"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        {"chat"}
                      </span>
                    </a>
                    <a
                      aria-label="Global Boutique"
                      className="w-8 h-8 rounded-full bg-surface/10 flex items-center justify-center hover:bg-secondary hover:text-on-secondary transition-colors"
                      href="#"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        {"public"}
                      </span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-space-lg flex flex-col md:flex-row items-center justify-between gap-space-md">
                <p className="font-label-sm text-label-sm text-surface-variant uppercase tracking-widest text-center md:text-left">
                  {
                    "\n          © 2025 ISHAALYA Atelier. Handcrafted in India. All Rights Reserved.\n        "
                  }
                </p>

                <div className="flex items-center flex-wrap gap-2 text-surface-variant font-label-sm text-[10px] tracking-wider uppercase">
                  <span className="px-2 py-1 bg-surface/10 rounded">
                    {"UPI"}
                  </span>
                  <span className="px-2 py-1 bg-surface/10 rounded">
                    {"VISA"}
                  </span>
                  <span className="px-2 py-1 bg-surface/10 rounded">
                    {"MASTERCARD"}
                  </span>
                  <span className="px-2 py-1 bg-surface/10 rounded">
                    {"RUPAY"}
                  </span>
                  <span className="px-2 py-1 bg-surface/10 rounded">
                    {"NETBANKING"}
                  </span>
                  <span className="px-2 py-1 bg-surface/10 rounded">
                    {"AMEX"}
                  </span>
                </div>
              </div>
            </div>
          </section>
  );
}
