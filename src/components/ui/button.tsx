'use client'

import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
	'inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50 disabled:pointer-events-none active:scale-[0.97]',
	{
		variants: {
			variant: {
				default:
					'bg-foreground text-background hover:bg-primary hover:text-primary-foreground shadow-[inset_0_1px_0_hsl(0_0%_100%/0.25),0_8px_24px_-8px_hsl(var(--primary)/0.5)]',
				destructive: 'bg-destructive text-destructive-foreground',
				outline:
					'glass glass-pill text-foreground hover:text-primary',
				secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/70',
				ghost: 'bg-transparent text-muted-foreground hover:bg-foreground/[0.06] hover:text-foreground',
				link: 'text-primary underline underline-offset-4 hover:text-primary/80'
			},
			size: {
				default: 'h-11 px-5',
				sm: 'h-9 px-4 text-[13px]',
				lg: 'h-12 px-6 text-base',
				xl: 'h-14 px-8 text-lg',
				icon: 'h-11 w-11 p-0'
			}
		},
		defaultVariants: { variant: 'default', size: 'default' }
	}
)

export interface ButtonProps
	extends React.ButtonHTMLAttributes<HTMLButtonElement>,
		VariantProps<typeof buttonVariants> {
	asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
	({ className, variant, size, asChild = false, ...props }, ref) => {
		const Comp = asChild ? Slot : 'button'
		return <Comp className={cn(buttonVariants({ variant, size }), className)} ref={ref} {...props} />
	}
)
Button.displayName = 'Button'

export { Button, buttonVariants }
