'use client'

import { useState, useEffect } from 'react'
import styles from './TestimonialsSection.module.css'

const testimonials = [
    {
        id: 1,
        name: 'Priya & Rahul',
        quote: 'Live Film Production captured our wedding beautifully! Every moment was perfect, and the cinematic quality exceeded our expectations.',
        location: 'Delhi',
    },
    {
        id: 2,
        name: 'Anjali & Vikram',
        quote: 'The team was professional, creative, and made us feel so comfortable. Our pre-wedding shoot was absolutely magical!',
        location: 'Dehradun',
    },
    {
        id: 3,
        name: 'Sneha & Arjun',
        quote: 'We are so grateful for the stunning wedding film. It perfectly captures the emotions and joy of our special day. Highly recommended!',
        location: 'Noida',
    },
]

export default function TestimonialsSection() {
    const [currentIndex, setCurrentIndex] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % testimonials.length)
        }, 5000)

        return () => clearInterval(interval)
    }, [])

    const goToSlide = (index: number) => {
        setCurrentIndex(index)
    }

    return (
        <section id="testimonials" className={styles.testimonials}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h2 className={styles.title}>What Couples Say</h2>
                    <div className={styles.divider}></div>
                    <p className={styles.subtitle}>
                        Real stories from real couples who trusted us with their special moments
                    </p>
                </div>

                <div className={styles.sliderWrapper}>
                    <div className={styles.slider}>
                        {testimonials.map((testimonial, index) => (
                            <div
                                key={testimonial.id}
                                className={`${styles.slide} ${index === currentIndex ? styles.active : ''}`}
                            >
                                <div className={styles.quoteIcon}>"</div>
                                <p className={styles.quote}>{testimonial.quote}</p>
                                <div className={styles.author}>
                                    <h4 className={styles.name}>{testimonial.name}</h4>
                                    <p className={styles.location}>{testimonial.location}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className={styles.dots}>
                        {testimonials.map((_, index) => (
                            <button
                                key={index}
                                className={`${styles.dot} ${index === currentIndex ? styles.activeDot : ''}`}
                                onClick={() => goToSlide(index)}
                                aria-label={`Go to testimonial ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
