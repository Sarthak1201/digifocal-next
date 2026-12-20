"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";

const services = [
  { title: "Software Solutions", href: "/services/software-solutions", description: "Web apps, mobile apps and custom platforms" },
  { title: "Automation Services", href: "/services/automation", description: "RPA, workflow and AI-driven automation" },
  { title: "Management Consulting", href: "/services/consulting", description: "Digital transformation, architecture and strategy" },
  { title: "Talent Solutions", href: "/services/talent", description: "Recruitment and HR consulting" },
];

const products = [
  {
    title: "Recruit AI",
    href: "/products/recruit-ai",
    description: "Fetch, screen, rank and format CVs in minutes",
  },
  {
    title: "Clinic OS",
    href: "/products/clinic-os",
    description: "Appointments, WhatsApp, billing and patient recall",
  },
];

const navLinks = [
  { title: "Home", href: "/#hero", activePath: "/" },
  { title: "About", href: "/about", activePath: "/about" },
  { title: "Careers", href: "/careers", activePath: "/careers" },
];

const trailingNavLinks = [
  { title: "Blogs", href: "/blogs", activePath: "/blogs" },
  { title: "Contact", href: "/contact", activePath: "/contact" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (path: string) =>
    path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(`${path}/`);

  const handleLinkClick = () => setMobileMenuOpen(false);

  const renderDesktopLink = (item: (typeof navLinks)[number]) => (
    <NavigationMenuItem key={item.title}>
      <Link
        href={item.href}
        className={cn(
          "block px-4 py-2 text-base font-medium transition-colors hover:text-primary",
          isActive(item.activePath) ? "text-primary" : "text-muted-foreground",
        )}
      >
        {item.title}
      </Link>
    </NavigationMenuItem>
  );

  const renderDropdown = (
    label: string,
    sectionPath: string,
    items: typeof services,
    compact = false,
  ) => (
    <NavigationMenuItem>
      <NavigationMenuTrigger
        className={cn(
          "bg-transparent text-base text-muted-foreground hover:text-primary data-[state=open]:text-primary",
          isActive(sectionPath) && "text-primary",
        )}
      >
        {label}
      </NavigationMenuTrigger>
      <NavigationMenuContent>
        <ul
          className={cn(
            "grid gap-3 border border-border bg-card p-4",
            compact ? "w-[440px] grid-cols-2" : "w-[500px] grid-cols-2",
          )}
        >
          {items.map((item, index) => (
            <motion.li
              key={item.title}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <NavigationMenuLink asChild>
                <Link
                  href={item.href}
                  className="group block h-full select-none rounded-sm border border-transparent p-4 transition-colors hover:border-primary/20 hover:bg-secondary"
                >
                  <div className="text-sm font-medium text-foreground transition-colors group-hover:text-primary">
                    {item.title}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </Link>
              </NavigationMenuLink>
            </motion.li>
          ))}
        </ul>
      </NavigationMenuContent>
    </NavigationMenuItem>
  );

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
    >
      <div className="w-full px-4 lg:px-8">
        <nav className="flex h-16 items-center justify-between lg:h-20" aria-label="Primary navigation">
          <Link href="/#hero" className="flex items-center" onClick={handleLinkClick} aria-label="Digifocal IT Solutions home">
            <motion.img
              src="/DigifocalLogo.jpg"
              alt="Digifocal IT Solutions"
              width={340}
              height={149}
              fetchPriority="high"
              className="h-10 w-auto object-contain lg:h-12"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            />
          </Link>

          <div className="hidden items-center lg:flex">
            <NavigationMenu>
              <NavigationMenuList>
                {navLinks.map(renderDesktopLink)}
                {renderDropdown("Services", "/services", services)}
                {renderDropdown("Products", "/products", products, true)}
                {trailingNavLinks.map(renderDesktopLink)}
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <AnimatePresence mode="wait">
              {mobileMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="h-6 w-6" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="h-6 w-6" />
                </motion.div>
              )}
            </AnimatePresence>
          </Button>
        </nav>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-border bg-background lg:hidden"
          >
            <div className="flex flex-col space-y-4 px-6 py-6 shadow-lg">
              {navLinks.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  onClick={handleLinkClick}
                  className={cn(
                    "text-lg font-medium transition-colors hover:text-primary",
                    isActive(item.activePath) ? "text-primary" : "text-foreground",
                  )}
                >
                  {item.title}
                </Link>
              ))}

              <MobileLinkGroup label="Services" items={services} onLinkClick={handleLinkClick} />
              <MobileLinkGroup label="Products" items={products} onLinkClick={handleLinkClick} />

              {trailingNavLinks.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  onClick={handleLinkClick}
                  className={cn(
                    "text-lg font-medium transition-colors hover:text-primary",
                    isActive(item.activePath) ? "text-primary" : "text-foreground",
                  )}
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function MobileLinkGroup({
  label,
  items,
  onLinkClick,
}: {
  label: string;
  items: typeof services;
  onLinkClick: () => void;
}) {
  return (
    <div className="py-2">
      <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </p>
      <div className="flex flex-col space-y-3 border-l-2 border-border/50 pl-3">
        {items.map((item) => (
          <Link
            key={item.title}
            href={item.href}
            onClick={onLinkClick}
            className="text-base text-foreground/80 transition-colors hover:text-primary"
          >
            {item.title}
          </Link>
        ))}
      </div>
    </div>
  );
}
