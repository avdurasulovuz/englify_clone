import React from 'react'
import logos from '../assets/headerLogo.png'
import rasm from '../assets/teacher_azam.jpg'

function Header() {
  return (
    <div>
      <header className="fixed top-5 left-4 right-4 z-50">
        <div className="mx-auto max-w-6xl">
          <div className="bg-white flex items-center justify-between px-8 py-3 rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.12)]">
            <img src={logos} alt="logo" className="w-32 object-contain" />
            <ul className="hidden md:flex gap-10 text-xl text-purple-900 font-semibold ">
              <li><a href="#home">Maktab haqida</a></li>
              <li><a href="#pricing">Tariflar</a></li>
              <li><a href="#contact">Aloqa</a></li>
              <li><a href="#results">Natijalar</a></li>
            </ul>
            <button className="bg-[#00A4FF] rounded-full px-8 py-3 text-base text-white font-semibold">
              Student App
            </button>
          </div>
        </div>
      </header>

      <section className="bg-[#00A4FF] min-h-screen pt-36">
        <div className="max-w-6xl mx-auto px-6 flex items-center gap-10">
          <div className="flex-1">
            <h1 className="text-white text-6xl font-bold leading-tight">
              General English
            </h1>
            <p className="text-white text-xl font-semibold mt-4">
              Ingliz tilini zamonaviy metodlar yordamida <br />
              tez va samarali o'rganing
            </p>


            <div className="bg-white p-6 rounded-2xl shadow-2xl mt-8 w-120">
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
          <div className="flex-1 flex justify-center">
            <img src={rasm} alt="hero" className="w-full max-w-md object-contain" />
          </div>
        </div>
      </section>
    </div>
  )
}

export default Header