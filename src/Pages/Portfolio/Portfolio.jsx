import Card from "../../Components/Card/Card";
import Info from "../../Components/Info/Info";
import Navbar from "../../Components/Navbar/Navbar";

import img1 from '../../assets/images/poert1.png'
import img2 from '../../assets/images/port2.png'
import img3 from '../../assets/images/port3.png'

export default function Portfolio() {
  return <>
   <section className=" d-flex flex-column vh-100">
    <Navbar/>
    <div className="container vh-100 d-flex align-items-center">
      <div className="row g-3 ">
        <Card imgSrc={img1}/>
        <Card imgSrc={img2}/>
        <Card imgSrc={img3}/>
        <Card imgSrc={img1}/>
        <Card imgSrc={img2}/>
        <Card imgSrc={img3}/>
      </div>
    </div>
     <Info/>
   </section>
  
  </>
}
