import { cn } from '@/lib/utils';

export default function StatsCard({
  title,
  value,
  icon: Icon,
  color = 'from-blue-500 to-blue-600',
  description,
}) {
  return (
    <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
      <div className="flex items-center gap-4">
        <div
          className={cn(
            'flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-white',
            color
          )}
        >
          {Icon && <Icon className="h-6 w-6" />}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
      </div>
      {description && (
        <p className="mt-3 text-xs text-gray-400">{description}</p>
      )}
    </div>
  );
}
