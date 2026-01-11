import "./Info.css";
export default function Info() {
  return (
    <>
    <div className="info ">
       <div className="  container">
        <div className="row g-2  d-flex justify-content-between py-3">
          <div className=" col-md-12 col-lg-4 text-center">
            <h3 className="text-white">LOCATION</h3>
            <p className="text-white">2215 John Daniel Drive</p>
            <p className="text-white">Clark, MO 65243</p>
          </div>
          <div className="col-md-12 col-lg-4  ">
            <h3 className=" text-white text-center">AROUND THE WEB</h3>
            <div className=" d-flex gap-2 justify-content-center">
              <div className="icondiv d-flex justify-content-center align-items-center">
                <i className=" text-white fa-brands fa-facebook"></i>
              </div>
              <div className="icondiv d-flex justify-content-center align-items-center">
                <i className=" text-white fa-brands fa-twitter"></i>
              </div>
              <div className="icondiv d-flex justify-content-center align-items-center">
                <i className=" text-white fa-brands fa-linkedin-in"></i>
              </div>
              <div className="icondiv d-flex justify-content-center align-items-center">
                <i className=" text-white fa-solid fa-globe"></i>
              </div>
            </div>
          </div>
          <div className=" col-md-12 col-lg-4 text-center">
            <h3 className=" text-white">ABOUT FREELANCER</h3>
            <p className=" text-white">
              Freelance is a free to use, licensed Bootstrap theme created by
              Route
            </p>
          </div>
        </div>
      </div>

      <div className="footer p-3 d-flex justify-content-center align-items-center">
        <p className="mb-0">Copyright © Your Website 2021</p>
      </div>
    </div>
     
    </>
  );
}
