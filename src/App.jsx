import { BrowserRouter, Route, Routes } from "react-router-dom"
import Layout from "./component/Layout"
import Home from "./component/homePages"
import About from "./component/aboutPages"
import Contact from "./component/contactPages"




function App(){
  return(
   <BrowserRouter>
   <Routes>



    <Route path="/" element={<Layout />} >
    <Route index element={<Home />} />
    <Route path="/About"  element={<About />} />
    <Route path="/Contact" element={<Contact />} />
     
    </Route>
   </Routes>
   
   
   
   
   
   
   </BrowserRouter>

  )
}
export default App;