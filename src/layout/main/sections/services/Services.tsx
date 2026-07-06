import styles from './services.module.css'
import Card from './card/CardComponent'

const Services = () => {
  return (
    <div className={styles.services}>
      <img className={styles.play} src="./public/play.svg" alt="" />
      <img className={styles.add} src="./public/add.svg" alt="" />
      <div className={styles.title}>
        <h3>
          <span>The Service We Provide</span>
          <span className={styles.text_center}>For You</span>
        </h3>
      </div>
      <div className={styles.cards}>
        <Card />
        <Card />
        <Card />
      </div>
    </div>


  )
}

export default Services