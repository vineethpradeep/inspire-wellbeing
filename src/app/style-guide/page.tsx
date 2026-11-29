import type { Metadata } from 'next';
import { StyleGuideView } from '@/features/style-guide/StyleGuideView';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: { absolute: 'Style guide | Inspire Wellbeing' },
  description: 'Colours, typography and standard controls used on the Inspire Wellbeing website.',
  robots: { index: false },
};

export default function StyleGuidePage() {
  return <StyleGuideView />;
}
