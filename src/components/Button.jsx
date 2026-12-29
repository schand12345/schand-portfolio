import { FiArrowUpRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'

// `to` renders a router link, `href` a normal link, neither a button.
export default function Button({ to, href, variant = 'primary', icon: Icon = FiArrowUpRight, className = '', children, ...rest }) {
  const external = href?.startsWith('http')
  const Tag = to ? Link : href ? 'a' : 'button'
  const linkProps = to ? { to } : href ? { href, ...(external && { target: '_blank', rel: 'noreferrer' }) } : {}

  return (
    <Tag className={`btn btn-${variant} ${className}`} {...linkProps} {...rest}>
      <span>{children}</span>
      <span className="btn-icon" aria-hidden="true">
        <Icon />
      </span>
    </Tag>
  )
}
