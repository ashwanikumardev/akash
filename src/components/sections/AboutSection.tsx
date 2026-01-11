import styles from './AboutSection.module.css'

export default function AboutSection() {
    return (
        <section id="about" className={styles.about}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={styles.textContent}>
                        <h2 className={styles.title}>Our Story</h2>
                        <div className={styles.divider}></div>
                        <p className={styles.paragraph}>
                            At <strong>Live Film Production</strong>, we believe every wedding is a unique love story waiting to be told.
                            Our passion lies in capturing the raw emotions, candid moments, and cinematic beauty that make your special day unforgettable.
                        </p>
                        <p className={styles.paragraph}>
                            Based in <strong>Noida, Delhi, and Dehradun</strong>, we bring years of experience in wedding photography and cinematography
                            to create timeless memories that you'll cherish forever. Our approach combines artistic vision with technical excellence,
                            ensuring every frame tells a part of your story.
                        </p>
                        <p className={styles.paragraph}>
                            We don't just document weddings – we craft visual narratives that capture the essence of your celebration.
                            From intimate pre-wedding shoots to grand destination weddings, we're dedicated to preserving the magic of your journey together.
                        </p>
                    </div>

                    <div className={styles.highlights}>
                        <div className={styles.highlightCard}>
                            <div className={styles.icon}>🎥</div>
                            <h3 className={styles.highlightTitle}>Cinematic Excellence</h3>
                            <p className={styles.highlightText}>
                                Film-quality production with state-of-the-art equipment
                            </p>
                        </div>

                        <div className={styles.highlightCard}>
                            <div className={styles.icon}>❤️</div>
                            <h3 className={styles.highlightTitle}>Emotional Storytelling</h3>
                            <p className={styles.highlightText}>
                                Capturing genuine moments and authentic emotions
                            </p>
                        </div>

                        <div className={styles.highlightCard}>
                            <div className={styles.icon}>🌟</div>
                            <h3 className={styles.highlightTitle}>Personalized Approach</h3>
                            <p className={styles.highlightText}>
                                Tailored services to match your unique vision
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
