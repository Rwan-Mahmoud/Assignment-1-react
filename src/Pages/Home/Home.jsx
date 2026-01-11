import Info from "../../Components/Info/Info";
import Navbar from "../../Components/Navbar/Navbar";
import "./Home.css";
// import x from "../../assets/images/avataaars.svg+xml"
export default function Home() {
  return (
    <>
      {/* <Navbar />

      <div className="homediv vh-100 d-flex flex-column justify-content-center align-items-center">
        <div>
        </div>
        <h1 className=" text-white ">start Framework</h1>
      </div>


      <Info /> */}

      <section className=" vh-100 d-flex flex-column ">
        <Navbar/>
        <div className="homediv vh-100 d-flex flex-column justify-content-center align-items-center">
          <h1 className="text-white fw-bold text-center">start Framework</h1>
          <div className=" d-flex  align-items-center">
            <div className="line"></div>
            <div><i className="fa-solid fa-star text-white px-3"></i></div>
            <div className="line"></div>
          </div>

          <div>
            <p className=" text-white">Graphic Artist - Web Designer - Illustrator</p>
          </div>
        </div>
        <Info/>
      </section>
    </>
  );
}
