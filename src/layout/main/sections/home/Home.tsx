import styles from './home.module.css'

const Home = () => {
  return (
    <div>
      <div className={styles.home}>
        <img className={styles.cube} src="./public/cube.svg" alt="" />
        <img className={styles.hero} src="./public/hero.png" alt="" />
        <img className={styles.line} src="./public/line.svg" alt="" />
        <img className={styles.sercal} src="./public/sercal.svg" alt="" />
        <img className={styles.play} src="./public/play.svg" alt="" />
        <img className={styles.add} src="./public/add.svg" alt="" />
        <h3 className={styles.build}>Build Your Awesome Platform</h3>
        <p className={styles.description}>
          Enver studio is a digital studio that offers several services such as UI/UX Design to developers, we will provide the best service for those of you who use our services.
        </p>
        <button className={styles.button}>Our Services</button>
      </div>
    </div>
  )
}

export default Home

