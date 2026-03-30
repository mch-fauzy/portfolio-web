export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export interface SocialLink {
  readonly label: string;
  readonly href: string;
  readonly target?: '_blank' | '_self';
  readonly rel?: string;
  readonly icon: string;
}
