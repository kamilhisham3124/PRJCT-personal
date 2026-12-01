export interface NavLinkItem {
  href: string;
  label: string;
  isExternal: boolean;
}

export const MAIN_NAV_ITEMS: readonly NavLinkItem[] = [
  { href: "/work", label: "Work", isExternal: false },
  { href: "/about", label: "About", isExternal: false },
  { href: "/lab", label: "Lab", isExternal: false },
  { href: "/contact", label: "Contact", isExternal: false },
];

export const CONTACT_CTA_ITEM: NavLinkItem = {
  href: "/contact",
  label: "Get in touch",
  isExternal: false,
};
