import img from '../assets/englify.jpg';
import img1 from '../assets/design.jpg'

function Fotter() {
  return (
    <div className="py-8 w-full bg-[#28004D]">
      <div className="max-w-6xl mx-auto  ">
        <div className='flex gap-30 '>
          <img src={img} alt="" className='max-w-36' />

          <p className='text-[#FFFFFF] '>
            Ommaviy oferta
            <br /> Maxfiy ma'lumotlar <br /> shaxsiy ma'lumotlarni qabul qilish
          </p>

          <h4 className='text-[#FFFFFF]'>+998 (55) 515-69-69</h4>
          <h4 className='text-[#FFFFFF]' >"ENGLIFY" MChJ <br />
              ИНН: 309795570</h4>
        </div>
        <hr  className='my-8'/>
        <div className='flex gap-4 items-center  '>
         <div className='w-8 h-8 bg-[#FFFF] rounded-xl flex justify-center items-center '><i class="fa-brands fa-facebook-f"></i></div>
         <div className='w-8 h-8 bg-white rounded-xl flex justify-center items-center'><i class="fa-brands fa-telegram"></i></div>
         <div className='w-8 h-8 bg-white rounded-xl flex justify-center items-center'><i class="fa-brands fa-youtube"></i></div>
          <h4 className='text-white font-extralight text-xl'>© "ENGLIFY", 2026 - Barcha huquqlar himoyalangan</h4>
          <div className='w-100 mt-4'>
          <img src={img1} alt="" />

        </div>
        </div>
        
      </div>
    </div>
  );
}

export default Fotter;
