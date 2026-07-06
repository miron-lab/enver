import styles from './card.module.css'

const CardComponent = () => {
  return (
    <div>
     <div className={styles.card}>
          <img className={styles.card_img} src="./public/add.svg" alt="" />
          <h3 className={styles.card_title}>UI/UX Design</h3>
          <p className={styles.card_description}>
            We create beautiful and functional user interfaces that enhance the user experience.
          </p>
     </div>
      <div className={styles.card2}>
          <img className={styles.card_img} src="./public/add.svg" alt="" />
          <h3 className={styles.card_title}>UI/UX Design</h3>
          <p className={styles.card_description}>
            We create beautiful and functional user interfaces that enhance the user experience.
          </p>
    </div>
     <div className={styles.card3}>
          <img className={styles.card_img} src="./public/add.svg" alt="" />
          <h3 className={styles.card_title}>UI/UX Design</h3>
          <p className={styles.card_description}>
            We create beautiful and functional user interfaces that enhance the user experience.
          </p>
    </div>
    </div>
  )
}

export default CardComponent