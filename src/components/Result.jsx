const natijalar =[
  {
    "id":1,
    "image":"./src/assets/izoh13.jpg"
  },
    {
    "id":2,
    "image":"./src/assets/izoh2.jpg"
  },
  {
    "id":3,
    "image":"./src/assets/izoh5.jpg"
  }, 
  {
    "id":4,
    "image":"./src/assets/izoh10.jpg"
  },
  {
    "id":5,
    "image":"./src/assets/izoh9.jpg"
  }, 
  {
    "id":6,
    "image":"./src/assets/izoh6.jpg"
  },
  {
    "id":7,
    "image":"./src/assets/izoh 7.jpg"
  },
  {
    "id":8,
    "image":"./src/assets/izoh8.jpg"
  },
  {
    "id":9,
    "image":"./src/assets/izoh9.jpg"
  },
  {
    "id":10,
    "image":"./src/assets/izoh4.jpg"
  },
  {
    "id":11,
    "image":"./src/assets/izoh11.jpg"
  },
  {
    "id":12,
    "image":"./src/assets/izoh12.jpg"
  },
  {
    "id":13,
    "image":"./src/assets/izoh1.jpg"
  }, 
  {
    "id":14,
    "image":"./src/assets/izoh14.jpg"
  },
]



function Result() {
  return(
   <div className="py-16   bg-[#FFFFFF]">
    <div className="max-w-6xl mx-auto px-6">
      <h2 className="text-[#28004D] text-center font-bold text-5xl mb-10 mx-24">
        O'quvchilarning izohlari🤩
      </h2>
      
      <div className="flex gap-6 overflow-x-auto pb-4">
        {natijalar.map((natija) =>(
          <div key={natija.id} className="shrink-0 w-50 bg-white rounded-2xl shadow-md overflow-hidden">
          <img src={natija.image} alt="natija." className="h-96 w-full"/>
          </div>
        ))}

      </div>
    </div>

   </div>
  )
}

export default Result