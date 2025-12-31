import React from 'react'

interface TitleProps {
  children: React.ReactNode
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  center?: boolean
}

function Title({ 
  children, 
  className = '', 
  as: Component = 'h2',
  center = false 
}: TitleProps) {
  const alignment = center ? 'text-center' : 'text-left'
  
  return (
    <Component className={`font-bold text-gray-900 ${alignment} ${className}`}>
      {children}
    </Component>
  )
}

export default Title