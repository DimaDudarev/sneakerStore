import styles from './Settings.module.css'


function Settings() {

  return (



<div className={styles.settings}>
            <div className={styles.filters}>
                <p>FILTERS</p>
                <div className={styles.settingsSign}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <line x1="4" y1="7" x2="20" y2="7" stroke="white" stroke-width="1.8" stroke-linecap="round"/>
                    <circle cx="9" cy="7" r="2.2" fill="white"/>
                    <line x1="4" y1="12" x2="20" y2="12" stroke="white" stroke-width="1.8" stroke-linecap="round"/>
                    <circle cx="15" cy="12" r="2.2" fill="white"/>
                    <line x1="4" y1="17" x2="20" y2="17" stroke="white" stroke-width="1.8" stroke-linecap="round"/>
                    <circle cx="11" cy="17" r="2.2" fill="white"/>
                    </svg>
                </div>
            </div>
            <div className={styles.prices}>
                <p>PRICE RANGE</p>
                <div className={styles.controler}>-----------------</div>
            </div>
            <div className={styles.brand}>
                <p>BRAND</p>
                <ul className={styles.brandList}>
                    <li>#  Nike</li>
                    <li>#  Adidas</li>
                    <li>#  Puma</li>
                </ul>
            </div>
            <div className={styles.size}>
                <p className={styles.sizeSign}>SIZE</p>
                <div className={styles.sizeBank}>
                    <div className={styles.sizeOption}>7</div>
                    <div className={styles.sizeOption}>7.5</div>
                    <div className={styles.sizeOption}>8</div>
                    <div className={styles.sizeOption}>8.5</div>
                    <div className={styles.sizeOption}>9</div>
                    <div className={styles.sizeOption}>9.5</div>
                    <div className={styles.sizeOption}>10</div>
                    <div className={styles.sizeOption}>10.5</div>
                    <div className={styles.sizeOption}>11</div>
                    <div className={styles.sizeOption}>11.5</div>
                    <div className={styles.sizeOption}>12</div>
                    <div className={styles.sizeOption}>13</div>
                </div>
            </div>
            <div className={styles.filtersBtnWrapper}>
                <button className={styles.clearFilters}>
                    <span className={styles.textCf}>CLEAR FILTERS </span>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 7h14" stroke="#FF3B30" stroke-width="1.8" stroke-linecap="round"/>
                        <path d="M9 7V5.5c0-.8.7-1.5 1.5-1.5h3c.8 0 1.5.7 1.5 1.5V7" stroke="#FF3B30" stroke-width="1.8" stroke-linecap="round"/>
                        <path d="M6.5 7l.8 12.5c.1.8.8 1.5 1.6 1.5h6.2c.8 0 1.5-.7 1.6-1.5L17.5 7" stroke="#FF3B30" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                        <line x1="10" y1="11" x2="10" y2="17" stroke="#FF3B30" stroke-width="1.6" stroke-linecap="round"/>
                        <line x1="14" y1="11" x2="14" y2="17" stroke="#FF3B30" stroke-width="1.6" stroke-linecap="round"/>
                    </svg>
                </button>
            </div>

        </div>

  )
}

export default Settings