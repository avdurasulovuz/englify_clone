import headerLogo from '../assets/headerLogo.png';
import appImg from '../assets/app.png';
import qr from '../assets/app_store_qr_code.jpg';
import qr1 from '../assets/google_play_qr_code.jpg'

function ApplicationEnglify() {
  return (
    <div className="bg-[#00A4FF]">
      <div className='max-w-6xl mx-auto'>

      
      <div className='flex '>

      
       <div> 
        <div className="w-68 mb-8">
          <img src={headerLogo} alt="" />
        </div>
        
        <div className="flex items-center justify-between gap-8">
          <div className="font-extrabold text-white text-2xl ">
            Englify - ingliz tilini o'rganish uchun mo'ljallangan maxsus ilova  <br />         
            bo'lib, so'z boyligi, grammatika, talaffuzni yaxshilashga yordam <br />
            beradi. Qo'shimcha interaktiv darslar, mini-o'yinlar, zoom <br />
            darslari, sun'iy intellekt yordamchisi va moslashuvchan <br />
            mashqlar darslarni samarali o'zlashtirish va mustahkamlashga <br />
            yordam beradi. Istalgan vaqtda o'zingizga qulay tezlikda <br />
            o'rganing!
          </div>

        </div>
        <div className='flex w-40 gap-10 h-40 my-12'>
            <img src={qr} alt="" />
            <img src={qr1} alt="" />
            
          </div>
          </div>
 
   
        <div className=" -my-10  w-104 mt-38">
            <img src={appImg} alt=""  className='ml-[235px]'/>
           </div>
      </div>
      </div>

    </div>


  );
}

export default ApplicationEnglify;