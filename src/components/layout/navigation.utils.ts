import { ROUTES } from '@/constants/routes';

const path = (href: string) => href.split(/[?#]/)[0] ?? href;

export function isActive(pathname: string, href: string): boolean {
  const target = path(href);
  return target === ROUTES.home ? pathname === target : pathname === target || pathname.startsWith(`${target}/`);
}
