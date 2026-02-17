import * as React from 'react'
import { cn } from '@/lib/utils'

const Avatar = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('inline-flex items-center justify-center overflow-hidden rounded-full', className)} {...props} />
)

const AvatarFallback = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('flex items-center justify-center', className)} {...props} />
)

const AvatarImage = ({ className, ...props }: React.ImgHTMLAttributes<HTMLImageElement>) => (
  // minimal wrapper around img
  // eslint-disable-next-line jsx-a11y/alt-text
  <img className={cn('block w-full h-full object-cover', className)} {...props} />
)

export { Avatar, AvatarFallback, AvatarImage }
