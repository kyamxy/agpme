import * as React from 'react'
import { cn } from '@/lib/utils'

const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea ref={ref} className={cn('min-h-[80px] w-full rounded-md border px-3 py-2', className)} {...props} />
  )
)

Textarea.displayName = 'Textarea'

export { Textarea }
