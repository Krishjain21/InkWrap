import Head from 'next/head'
import styles from './bliss-clone.module.css'

const offerings = [
    'Corrugated Boxes',
    'Luxury Rigid Boxes',
    'Mono Cartons',
    'E-commerce Mailers',
    'Paper Carry Bags',
    'Food Grade Packaging'
]

const processSteps = [
    { title: 'Consultation', text: 'Tell us your product, quantity and brand direction.' },
    { title: 'Prototype', text: 'We create structural + print mockups for approval.' },
    { title: 'Production', text: 'Automated manufacturing with strict QC checks.' },
    { title: 'Delivery', text: 'Safe dispatch with timeline-driven logistics.' }
]

export default function BlissClonePage() {
    return (
        <>
            <Head>
                <title>Bliss Style Clone | InkWrap</title>
                <meta name="description" content="A dedicated page that closely mirrors Bliss Packaging style." />
            </Head>

            <div className={styles.page}>
                <header className={styles.topbar}>
                    <div className={styles.wrap}>
                        <div className={styles.brand}>INKWRAP <span>PACKAGING</span></div>
                        <nav>
                            <a href="#home">Home</a>
                            <a href="#about">About</a>
                            <a href="#services">Services</a>
                            <a href="#process">Process</a>
                            <a href="#contact">Contact</a>
                        </nav>
                        <a href="#contact" className={styles.quoteBtn}>Get Free Quote</a>
                    </div>
                </header>

                <section id="home" className={styles.hero}>
                    <div className={styles.overlay} />
                    <div className={styles.wrapHero}>
                        <p>Custom Printed Packaging Manufacturer</p>
                        <h1>Design-Led Packaging That Elevates Your Brand</h1>
                        <h2>Premium boxes, bags, and labels for D2C, retail, and gifting brands.</h2>
                        <div className={styles.heroBtns}>
                            <a href="#services" className={styles.solid}>Explore Solutions</a>
                            <a href="#contact" className={styles.outline}>Talk to Consultant</a>
                        </div>
                    </div>
                </section>

                <section id="about" className={styles.about}>
                    <div className={styles.wrapCols}>
                        <div>
                            <h3>About Our Packaging Company</h3>
                            <p>
                                We craft production-ready packaging systems with attention to structure, finish,
                                and brand consistency. From startup batches to enterprise volumes, our approach
                                is focused on quality, speed, and long-term reliability.
                            </p>
                        </div>
                        <div className={styles.stats}>
                            <article><strong>1000+</strong><span>Custom Projects</span></article>
                            <article><strong>98%</strong><span>Repeat Clients</span></article>
                            <article><strong>7 Days</strong><span>Average Dispatch</span></article>
                        </div>
                    </div>
                </section>

                <section id="services" className={styles.services}>
                    <div className={styles.wrapCols}>
                        <h3>Our Core Offerings</h3>
                        <div className={styles.grid}>
                            {offerings.map(item => <article key={item}>{item}</article>)}
                        </div>
                    </div>
                </section>

                <section id="process" className={styles.process}>
                    <div className={styles.wrapCols}>
                        <h3>How We Work</h3>
                        <div className={styles.stepGrid}>
                            {processSteps.map(step => (
                                <article key={step.title}>
                                    <h4>{step.title}</h4>
                                    <p>{step.text}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section id="contact" className={styles.contact}>
                    <div className={styles.wrapCols}>
                        <div>
                            <h3>Let&apos;s build your packaging line</h3>
                            <p>Get MOQ, pricing and timeline details from our team within one working day.</p>
                        </div>
                        <div className={styles.contactCard}>
                            <p><strong>Email:</strong> inkwrapsolutions@gmail.com</p>
                            <p><strong>Phone:</strong> +91 95821 32261</p>
                            <a href="mailto:inkwrapsolutions@gmail.com" className={styles.solid}>Request Proposal</a>
                        </div>
                    </div>
                </section>

                <footer className={styles.footer}>© {new Date().getFullYear()} InkWrap Solutions. All rights reserved.</footer>
            </div>
        </>
    )
}
