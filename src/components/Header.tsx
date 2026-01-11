'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import styles from './Header.module.css'

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const scrollToSection = (sectionId: string) => {
        const element = document.getElementById(sectionId)
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
            setIsMobileMenuOpen(false)
        }
    }

    return (
        <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
            <div className={styles.container}>
                <div className={styles.logo}>
                    <Link href="/">
                        <span className={styles.logoText}>Live Film Production</span>
                    </Link>
                </div>

                <nav className={`${styles.nav} ${isMobileMenuOpen ? styles.navOpen : ''}`}>
                    <button onClick={() => scrollToSection('home')} className={styles.navLink}>
                        Home
                    </button>
                    <button onClick={() => scrollToSection('about')} className={styles.navLink}>
                        About
                    </button>
                    <button onClick={() => scrollToSection('services')} className={styles.navLink}>
                        Services
                    </button>
                    <button onClick={() => scrollToSection('portfolio')} className={styles.navLink}>
                        Portfolio
                    </button>
                    <button onClick={() => scrollToSection('testimonials')} className={styles.navLink}>
                        Testimonials
                    </button>
                    <button onClick={() => scrollToSection('contact')} className={styles.navLink}>
                        Contact
                    </button>
                </nav>

                <button
                    className={styles.mobileMenuButton}
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Toggle menu"
                >
                    <span className={styles.hamburger}></span>
                    <span className={styles.hamburger}></span>
                    <span className={styles.hamburger}></span>
                </button>
            </div>
        </header>
    )
}
