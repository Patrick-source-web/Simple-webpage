import Header from "./components/Header"
import Heading from "./components/Heading"
import Img from "./components/Img"
import Description from "./components/Description"
import Button from "./components/Button"
import Footer from "./components/Footer"

function App() {
  

  return (
    <>
    <div>
      <Header />
    </div>
    <div className="w-1/2  mx-auto py-20">
      <Heading />
      <Img />
      <Description />
      <Button />
    
    </div>
    <Footer/>
    </>
  )
}

export default App
