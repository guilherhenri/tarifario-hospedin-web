import cn from 'classnames'

export function Label({ className, ...props }: React.ComponentProps<'label'>) {
  return (
    <label
      className={cn(
        `text-sm leading-none font-semibold select-none
        group-data-[disabled=true]:pointer-events-none
        group-data-[disabled=true]:opacity-50`,
        className,
      )}
      {...props}
    />
  )
}
