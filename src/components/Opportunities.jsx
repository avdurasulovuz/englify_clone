function Opportunities (){
  return (
       <div className="bg-[#F5F6FA]">
        <div className="max-w-6xl mx-auto ">
          <h2 className="text-left text-5xl font-bold text-[#28004D] pt-10">Kurslarimiz aynan</h2>

           <div className="flex py-10">
           
          {/* birinchi quti */}
           <div>
            <div className="border-2 border-[#E7B458] rounded-4xl p-3 w-90 h-50 mt-10 bg-[#FFD587] justify-start font-bold" >
              <h4 className="text-[#28004D] text-2xl mt-2">Abituriyentlar</h4>
               <p className="text-[#28004D] mt-4">Davlat va chet el universitetlari, litsey va boshqa o'quv muassasalari imtihonlariga ingliz tilidan tayyorlanuvchilar uchun </p>
            </div>

            <div className="border-2 border-[#B8A3C6] rounded-4xl p-3 w-90 h-45 mt-4 bg-[#D3D3F1] justify-start font-bold" >
              <h4 className="text-[#28004D] text-2xl mt-2">Maktab o'quvchilari</h4>
               <p className="text-[#28004D] mt-4">Ingliz tilini o'rganib, darsdan bo'sh vaqtlarini samarali o'tkazishni xohlovchi o'quvchilar uchun </p>
            </div>
           </div>

           {/* ikkinchi quti */}
           <div className="mx-8">
            <div className="border-2 border-[#96E66E] rounded-4xl p-3 w-92 h-50 mt-10 bg-[#B9FF97] justify-start font-bold" >
               <h4 className="text-[#28004D] text-2xl mt-2">Havaskorlar </h4>
               <p className="text-[#28004D] mt-4">Yangi til va madaniyatlarni o'rganishga qiziquvchi sayohatchilar, poliglotlar uchun </p>
            </div>

            <div className="border-2 border-[#BD90EC] rounded-4xl p-3 w-92 h-40 mt-4 bg-[#DBB7FF] justify-start font-bold" >
               <h4 className="text-[#28004D] text-2xl mt-2">Talabalar</h4>
               <p className="text-[#28004D] mt-4">Darslardan tashqari zamonaviy kasblarni o'rganib moliyaviy erkinlikka erishmoqchi bo'lgan yoshlar uchun</p>
            </div>

           </div>

           {/* uchinchi quti */}
           <div>
             <div className="border-2 border-[#72A3E4] rounded-4xl p-3 w-90 h-45 mt-10 bg-[#A2CAFF] justify-start font-bold" >
               <h4 className="text-[#28004D] text-2xl mt-2">Ma'lum kasb egalari</h4>
               <p className="text-[#28004D] mt-4">Qo'shimcha til bilish orqali o'z karyerasida o'sishni reja qilyotgan xodimlar uchun</p>
            </div>

            <div className="border-2 border-[#E0CE46] rounded-4xl p-3 w-90 h-50 mt-4 bg-[#FFF18A] justify-start font-bold" >
               <h4 className="text-[#28004D] text-2xl mt-2">Ma'lum kasb egalari</h4>
               <p className="text-[#28004D] mt-4">Qo'shimcha til bilish orqali o'z karyerasida o'sishni reja qilyotgan xodimlar uchun</p>
            </div>
           </div>

        </div>
        {/* tugma */}
        <div className=" w-auto h-20 roundend-sm bg-[#3FFC9B] rounded-2xl">
          <h2 className="text-[#28004D] font-bold aligin-center text-center pt-6  justify-center text-xl ">Ishtirok etish!</h2>
        </div>
        </div>    
       </div>
  ) 
}

export default Opportunities