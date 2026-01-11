import Info from "../../Components/Info/Info";
import Navbar from "../../Components/Navbar/Navbar";
import './Contact.css'

export default function Contact() {
  return (
    <>
      <section className=" d-flex flex-column">
        <Navbar />
        <div className=" vh-100  pt-5 d-flex justify-content-center">
          <form action="" className=" d-flex flex-column w-50 ">
            <input type="text" name="username" placeholder="userName" className="btnline py-2 my-2"/>
            <input type="text" name="age" placeholder="userAge" className="btnline py-2 my-2" />
            <input type="email" name="userEmail" placeholder="userEmail" className="btnline py-2 my-2" />
            <input type="password" name="password" placeholder="userPassword" className="btnline py-2 my-2"/>
            <button className=" text-white">send Message</button>
          </form>
        </div>
        <Info />
      </section>
    </>
  );
}
