import styles from './ServicesSection.module.css'

const services = [
    {
        icon: '💍',
        title: 'Wedding Photography',
        description: 'Comprehensive coverage of your special day with artistic and candid shots that capture every precious moment.',
    },
    {
        icon: '💑',
        title: 'Pre-Wedding Shoots',
        description: 'Romantic and creative pre-wedding sessions at stunning locations to celebrate your love story.',
    },
    {
        icon: '🎬',
        title: 'Wedding Films',
        description: 'Cinematic wedding films with professional editing, music, and storytelling that brings your day to life.',
    },
    {
        icon: '📸',
        title: 'Candid Photography',
        description: 'Natural, unposed moments captured beautifully to preserve the genuine emotions of your celebration.',
    },
    {
        icon: '✈️',
        title: 'Destination Weddings',
        description: 'Full-service photography and videography for destination weddings across India and beyond.',
    },
]

export default function ServicesSection() {
    return (
        <section id="services" className={styles.services}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h2 className={styles.title}>Our Services</h2>
                    <div className={styles.divider}></div>
                    <p className={styles.subtitle}>
                        Comprehensive wedding photography and cinematography services tailored to your needs
                    </p>
                </div>

                <div className={styles.grid}>
                    {services.map((service, index) => (
                        <div key={index} className={styles.serviceCard}>
                            <div className={styles.iconWrapper}>
                                <span className={styles.icon}>{service.icon}</span>
                            </div>
                            <h3 className={styles.serviceTitle}>{service.title}</h3>
                            <p className={styles.serviceDescription}>{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
