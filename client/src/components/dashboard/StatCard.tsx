import type { LucideIcon } from "lucide-react"

type StatVariant = "purple" | "blue" | "green" | "red"

interface StatCardProps {
  title: string
  value: number
  icon: LucideIcon
  variant: StatVariant
}

const variantStyles: Record<StatVariant, string> = {
  purple:
    "bg-violet-500/20 text-violet-700 dark:text-violet-300",

  blue:
    "bg-blue-500/20 text-blue-700 dark:text-sky-300",

  green:
    "bg-emerald-500/20 text-emerald-700 dark:text-emerald-300",

  red:
    "bg-rose-500/20 text-rose-700 dark:text-rose-300",
}

export default function StatCard({
  title,
  value,
  icon: Icon,
  variant,
}: StatCardProps) {
  return (
    <div className="glass-panel interactive flex
  flex-col gap-2 p-4">

      <div
        className={`flex size-11 items-center
          justify-center rounded-2xl
          ${variantStyles[variant]}`}
      >
        <Icon size={24} strokeWidth={2} />
      </div>

      <div>
        <p className="text-sm font-medium
          text-muted-foreground">
          {title}
        </p>

        <p className="mt-1 text-3xl font-bold
          tracking-tight">
          {value}
        </p>
      </div>

    </div>
  )
}