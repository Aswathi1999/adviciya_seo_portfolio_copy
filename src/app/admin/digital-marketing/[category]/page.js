'use client';
import { useParams } from 'next/navigation';
import DigitalMarketingList from '@/components/admin/DigitalMarketingList';
import { getCategoryBySlug } from '@/lib/digitalMarketingConstants';

export default function DigitalMarketingListPage() {
  const { category: slug } = useParams();
  const category = getCategoryBySlug(slug);
  if (!category) return <p className="text-sm text-gray-500">Unknown category.</p>;
  return <DigitalMarketingList category={category} />;
}
