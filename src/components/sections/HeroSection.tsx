'use client'

import { useEffect, useState } from 'react'
import Button from '../Button'
import styles from './HeroSection.module.css'

export default function HeroSection() {
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        setIsVisible(true)
    }, [])

    const scrollToPortfolio = () => {
        const element = document.getElementById('portfolio')
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
        }
    }

    const scrollToContact = () => {
        const element = document.getElementById('contact')
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
        }
    }

    return (
        <section id="home" className={styles.hero}>
            <div className={styles.overlay}></div>
            <div className={styles.content}>
                <div className={`${styles.textContent} ${isVisible ? styles.visible : ''}`}>
                    <h1 className={styles.headline}>
                        Captured Moments,<br />
                        <span className={styles.highlight}>Forever Memories</span>
                    </h1>
                    <p className={styles.subheadline}>
                        Crafting cinematic wedding films and timeless photography that tell your unique love story
                    </p>
                    <div className={styles.ctaButtons}>
                        <Button variant="primary" size="lg" onClick={scrollToPortfolio}>
                            View Portfolio
                        </Button>
                        <Button variant="outline" size="lg" onClick={scrollToContact}>
                            Book Your Date
                        </Button>
                    </div>
                </div>
            </div>

            <div className={styles.scrollIndicator}>
                <div className={styles.mouse}>
                    <div className={styles.wheel}></div>
                </div>
                <p>Scroll to explore</p>
            </div>
        </section>
    )
}
