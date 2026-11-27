import './Button.css'

export default function Button({
  variant = 'light', // 'light' | 'dark'
  size = 'md', // 'sm' | 'md'
  href,
  children,
  ...rest
}) {
  const Tag = href ? 'a' : 'button'

  return (
    <Tag
      className={`btn btn--${variant} btn--${size}`}
      href={href}
      {...rest}
    >
      {children}
    </Tag>
  )
}