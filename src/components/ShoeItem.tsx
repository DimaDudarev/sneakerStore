import styles from './ShoeItem.module.css'
import blackshoe from '@/assets/blackshoe.jpg'

function ShoeItem() {

  return (

    <div className={styles.shoeItem}>
        <img className={styles.blackShoe} src={blackshoe}></img>
        <div className={styles.bsInfo}>#</div>
    </div>

 )
}

export default ShoeItem