import styles from './Header.module.css'

export default function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.nav}>
                <a href="#home" className={styles.logoWrap}>
                    <img src="/images/logo.jpg" alt="InkWrap Solutions" className={styles.logoImg} />
                    <div className={styles.brand}>
                        <span className={styles.brandName}>InkWrap Solutions</span>
                        <span className={styles.brandTag}>Custom Packaging Partner</span>
                    </div>
                </a>

                <nav className={styles.links}>
                    <a href="#home">Home</a>
                    <a href="#about">About</a>
                    <a href="#products">Products</a>
                    <a href="#why-us">Why Us</a>
                    <a href="#contact">Contact</a>
                </nav>

                <a href="#contact" className={styles.cta}>Get Quote</a>
            </div>
        </header>
    )
}
