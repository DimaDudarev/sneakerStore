import styles from './Header.module.css'

function Header() {

  return (
    <>
     <header className={styles.header}>
        <span className={styles.logo}><i><span className={styles.sneaker}>SNEAKER</span>STORE</i></span>
        <ul className={styles.nav}>
            <li>HOME</li>
            <li className={styles.active}>CATALOG</li>
            <li>MEN</li>
            <li>WOMEN</li>
            <li className={styles.sale}>SALE</li>
        </ul>
        <div className={styles.upperButtons}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="7" stroke="white" stroke-width="1.8"/>
            <path d="M16.5 16.5L21 21" stroke="white" stroke-width="1.8" stroke-linecap="round"/>
            </svg>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="8" r="4" stroke="white" stroke-width="1.8"/>
            <path d="M4 20c0-3.5 3.5-6 8-6s8 2.5 8 6" stroke="white" stroke-width="1.8" stroke-linecap="round"/>
            </svg>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 5h2l2.5 12h11l2-9H7" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="9" cy="20" r="1.6" fill="white"/>
            <circle cx="17" cy="20" r="1.6" fill="white"/>
            </svg>
        </div>
    </header>
    </>
  )
}

export default Header