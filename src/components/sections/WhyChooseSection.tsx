import styles from './WhyChooseSection.module.css'

const reasons = [
    {
        icon: '👥',
        title: 'Professional Team',
        description: 'Experienced photographers and cinematographers dedicated to excellence',
    },
    {
        icon: '🎬',
        title: 'Cinematic Storytelling',
        description: 'Film-quality production that brings your love story to life',
    },
    {
        icon: '✨',
        title: 'Personalized Shoots',
        description: 'Customized packages tailored to your unique vision and style',
    },
    {
        icon: '🏆',
        title: 'High-Quality Delivery',
        description: 'Premium edited photos and films delivered on time, every time',
    },
    {
        icon: '💝',
        title: 'Trusted by Couples',
        description: 'Hundreds of happy couples across India trust us with their memories',
    },
    {
        icon: '🌍',
        title: 'Destination Expertise',
        description: 'Experienced in capturing weddings at stunning locations worldwide',
    },
]

export default function WhyChooseSection() {
    return (
        <section id="why-choose" className={styles.whyChoose}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h2 className={styles.title}>Why Choose Us</h2>
                    <div className={styles.divider}></div>
                    <p className={styles.subtitle}>
                        What makes Live Film Production the perfect choice for your special day
                    </p>
                </div>

                <div className={styles.grid}>
                    {reasons.map((reason, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.iconWrapper}>
                                <span className={styles.icon}>{reason.icon}</span>
                            </div>
                            <h3 className={styles.cardTitle}>{reason.title}</h3>
                            <p className={styles.cardDescription}>{reason.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
