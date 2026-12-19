import styles from './ShoeItem.module.css';

interface ShoeItemProps {
    /** Источник изображения. */
    pictureSource: string;
    /** Дополнительный класс. */
    textContent: string;
}

export function ShoeItem(
    { pictureSource, textContent }
    : ShoeItemProps) {
    return (
     <div className={styles.shoeItem}>
        <img className={styles.blackShoe} src={pictureSource}></img>
        <div className={styles.bsInfo}>{textContent}</div>
    </div>
    )
}