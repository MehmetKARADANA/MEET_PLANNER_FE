interface AvatarProps {
  name?: string
  size?: number
}

export default function Avatar({ name = '', size = 32 }: AvatarProps) {
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0]?.toUpperCase())
    .join('') || 'U'

  const dim = `${size}px`
  return (
    <div
      className="inline-flex items-center justify-center rounded-full bg-indigo-600 text-white font-medium"
      style={{ width: dim, height: dim }}
      aria-label={name}
      title={name}
    >
      <span className="text-xs">{initials}</span>
    </div>
  )
}


