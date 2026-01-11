
import './Card.css'
export default function Card(props) {
  return <>
  <div className="col-md-6 col-lg-4 ">
    <div className='cardimg position-relative rounded-2 overflow-hidden '>
      <img src={props.imgSrc} className='w-100' />
      <div className=' cardoverflow d-flex justify-content-center align-items-center'>
        <i class="fa-solid fa-plus text-white fw-bold display-1"></i>
      </div>
    </div>
  </div>
  </>
}
