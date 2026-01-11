import styles from './Button.module.css'

interface ButtonProps {
    children: React.ReactNode
    variant?: 'primary' | 'secondary' | 'outline'
    size?: 'sm' | 'md' | 'lg'
    onClick?: () => void
    href?: string
    type?: 'button' | 'submit' | 'reset'
    className?: string
}

export default function Button({
    children,
    variant = 'primary',
    size = 'md',
    onClick,
    href,
    type = 'button',
    className = '',
}: ButtonProps) {
    const buttonClass = `${styles.button} ${styles[variant]} ${styles[size]} ${className}`

    if (href) {
        return (
            <a href={href} className={buttonClass}>
                {children}
            </a>
        )
    }

    return (
        <button type={type} onClick={onClick} className={buttonClass}>
            {children}
        </button>
    )
}
