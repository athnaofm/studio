'use client';

import { GuidesSection } from '@/components/sections/guides';

export default function BlogPage() {
  return (
    <div className="py-16 md:py-24">
      <GuidesSection showViewAllButton={false} showAllGuides={true} />
    </div>
  );
}
