import { appIcon } from '../app-icon';

const SIZES = ['192', '512'];

export const dynamicParams = false;

export function generateStaticParams() {
  return SIZES.map((size) => ({ size }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ size: string }> }) {
  const { size } = await params;
  return appIcon(SIZES.includes(size) ? Number(size) : 192);
}
