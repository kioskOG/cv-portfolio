import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
	'inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-medium leading-none text-nowrap transition-colors duration-200',
	{
		variants: {
			variant: {
				default: 'bg-primary text-primary-foreground',
				secondary:
					'bg-foreground/[0.06] text-foreground/75 ring-1 ring-inset ring-foreground/10 hover:bg-foreground/10 hover:text-foreground',
				outline: 'ring-1 ring-inset ring-foreground/15 text-muted-foreground',
				destructive: 'bg-destructive text-destructive-foreground',
				info: 'bg-foreground/10 text-foreground',
				success: 'bg-foreground/10 text-foreground',
				warning: 'bg-foreground/10 text-foreground'
			}
		},
		defaultVariants: { variant: 'default' }
	}
)

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
	return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
