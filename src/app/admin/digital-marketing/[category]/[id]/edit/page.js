'use client';
import { useParams } from 'next/navigation';
import DigitalMarketingForm from '@/components/admin/DigitalMarketingForm';
import { getCategoryBySlug } from '@/lib/digitalMarketingConstants';

export default function DigitalMarketingEditPage() {
  const { category: slug, id } = useParams();
  const category = getCategoryBySlug(slug);
  if (!category) return <p className="text-sm text-gray-500">Unknown category.</p>;
  return <DigitalMarketingForm category={category} itemId={id} />;
}
