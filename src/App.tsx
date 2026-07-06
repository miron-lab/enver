import Header from "./layout/header/Header"
import Main from "./layout/main/Main"
import Footer from "./layout/footer/Footer"
import"./index.css"

const App = () => {
  return (
    <div className="container">
      <Header/>
      <Main/>
      <Footer/>
    </div>
  )
}

export default App