import { useState } from 'react'
import Head from 'next/head'
import Header from '../components/Header'
import ProductCard from '../components/ProductCard'
import ProductModal from '../components/ProductModal'
import products from '../data/products'
import styles from './index.module.css'

const highlights = [
    { title: 'Low MOQ', text: 'Start from short runs for pilot launches and seasonal campaigns.' },
    { title: 'Fast Turnaround', text: 'Dedicated production planning for faster dispatch timelines.' },
    { title: 'Custom Branding', text: 'Material, print and finishing options matched to your brand look.' },
    { title: 'Pan-India Delivery', text: 'Reliable shipping support for growing D2C and retail businesses.' }
]

export default function Home() {
    const [selected, setSelected] = useState(null)

    return (
        <>
            <Head>
                <title>InkWrap Solutions | Premium Packaging Manufacturer</title>
                <meta
                    name="description"
                    content="Custom packaging manufacturer for cartons, mailer boxes, rigid boxes and carry bags."
                />
            </Head>

            <Header />

            <main>
                <section id="home" className={styles.hero}>
                    <div className={styles.heroContent}>
                        <p className={styles.kicker}>Trusted Packaging Manufacturer</p>
                        <h1>Premium Printed Packaging for Modern Brands</h1>
                        <p>
                            We design and manufacture custom boxes and carry bags that improve shelf appeal,
                            protect products and strengthen your brand presence.
                        </p>
                        <div className={styles.heroActions}>
                            <a href="#products" className={styles.btnPrimary}>Explore Products</a>
                            <a href="#contact" className={styles.btnGhost}>Talk to Expert</a>
                        </div>
                    </div>
                    <img src="/images/hero.jpg" alt="Premium custom packaging" className={styles.heroImage} />
                </section>

                <section id="about" className={styles.about}>
                    <div>
                        <h2>About InkWrap Solutions</h2>
                        <p>
                            InkWrap is a Delhi-based custom packaging company focused on quality printing,
                            strong material selection and practical structural design. From food and gifting to
                            e-commerce and retail, we build packaging that looks premium and performs in real use.
                        </p>
                    </div>
                    <div className={styles.metrics}>
                        <article><strong>500+</strong><span>Projects Delivered</span></article>
                        <article><strong>50+</strong><span>Industries Served</span></article>
                        <article><strong>24-72h</strong><span>Sampling Window</span></article>
                    </div>
                </section>

                <section id="products" className={styles.section}>
                    <h2>Our Product Range</h2>
                    <p className={styles.subhead}>Click any product to see details and request an inquiry.</p>
                    <div className={styles.products}>
                        {products.map(product => (
                            <ProductCard key={product.id} product={product} onClick={() => setSelected(product)} />
                        ))}
                    </div>
                </section>

                <section id="why-us" className={styles.sectionAlt}>
                    <h2>Why Businesses Choose Us</h2>
                    <div className={styles.grid4}>
                        {highlights.map(item => (
                            <article key={item.title}>
                                <h3>{item.title}</h3>
                                <p>{item.text}</p>
                            </article>
                        ))}
                    </div>
                </section>

                <section id="contact" className={styles.contact}>
                    <div>
                        <h2>Ready to Build Your Packaging Line?</h2>
                        <p>Share your requirement and our team will connect with pricing and timelines.</p>
                    </div>
                    <div className={styles.contactCard}>
                        <p><strong>Phone:</strong> +91 95821 32261</p>
                        <p><strong>Email:</strong> inkwrapsolutions@gmail.com</p>
                        <p><strong>Address:</strong> New Delhi, India</p>
                        <a className={styles.btnPrimary} href="mailto:inkwrapsolutions@gmail.com">Request Quote</a>
                    </div>
                </section>
            </main>

            {selected && (
                <ProductModal
                    product={selected}
                    onClose={() => setSelected(null)}
                    onInquiry={product => {
                        const subject = encodeURIComponent(`Inquiry - ${product.name}`)
                        const body = encodeURIComponent(`Hello InkWrap Team,\n\nI need pricing for: ${product.name}.\nPlease share MOQ, lead time and customization options.`)
                        window.location.href = `mailto:inkwrapsolutions@gmail.com?subject=${subject}&body=${body}`
                    }}
                />
            )}
        </>
    )
}
