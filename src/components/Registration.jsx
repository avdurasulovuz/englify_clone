 function Registration() {
  return (
    <div className="py-18 pb-18  bg-[#F5F6FA] ">
      <div className="max-w-6xl mx-auto  ">
        <div className="px-6 flex gap-28 ">

        <div className="mt-12 ">
        <h2 className="text-[#28004D] font-bold text-3xl "> Orzuga yaqinroq bo'ling – <br /> o'qishga ariza bering! </h2>
          <p className="text-[#28004D]  font-bold text-xl mt-4">
             Ingliz tilini o'rganishni boshlash hech qachon <br /> bunchalik oson bo'lmagan. Englify - sizga online <br /> ta'limda ingliz tilini o'rganishning eng yaxshi <br /> usullarini taklif qiladi.
             Maqsadlaringizga tezroq <br /> erishish uchun darslarni bugundan boshlang!
          </p>
       </div>


       <div className="bg-white p-6 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.15)] border-4xl  border-gray-400 mt-2 w-140 h-80">
              <label className="block text-[#28004D] font-semibold text-base mb-1">
                Ismingiz va Familiyangiz
              </label>
              <input
                type="text"
                placeholder="Ismingiz va Familiyangiz"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-700 mb-4 outline-none focus:border-blue-400"
              />
              <label className="block text-[#28004D] font-semibold text-base mb-1">
                Telefon raqamingiz
              </label>
              <div className="flex gap-2">
                <select className="border border-gray-200 rounded-xl px-3 py-3 text-gray-700 outline-none">
                  <option>UZ</option>
                  <option>RU</option>
                  <option>ENG</option>
                </select>
                <input
                  type="tel"
                  placeholder="+998"
                  className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-gray-700 outline-none focus:border-blue-400"
                />
              </div>
              <button className="w-full bg-[#2CF88F] text-[#28004D] font-bold text-base py-3 rounded-xl mt-5">
                Ro'yxatdan o'tish
              </button>
              <p className="text-xs text-gray-400 text-center mt-3">
                Tugmani bosish orqali siz{' '}
                <span className="text-blue-500 underline cursor-pointer">
                  ommaviy offertamizga
                </span>{' '}
                rozilik bildirasiz!
              </p>
            </div>
        </div>
      </div> 
    </div>
  )
}

export default Registration