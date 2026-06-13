const teachers =[
  {
    "id":1,
    "image":"./src/assets/teacher.webp"
  },
  {
    "id":2,
    "image":"./src/assets/teacher1.webp"
  },
  {
    "id":3,
    "image":"./src/assets/teacher3.jpg"
  },
  {
    "id":4,
    "image":"./src/assets/teacher4.jpg"
  },
  {
    "id":5,
    "image":"./src/assets/teacher5.webp"
  },
  {
    "id":6,
    "image":"./src/assets/teacher6.jpg"
  },
  {
    "id":8,
    "image":"./src/assets/teacher8.webp"
  },
  {
    "id":9,
    "image":"./src/assets/teacher9.webp"
  },
  {
    "id":10,
    "image":"./src/assets/teacher10.webp"
  },
]




function Teacher() {
  return(
    <div className="py-16 pb-34 bg-[#F5F6FA] ">
       <div className="max-w-6xl mx-auto">
        <h2 className="text-[#28004D] text-center font-bold text-5xl mb-10 mx-24  ">
              Mentorlarimiz 
          <p className="text-2xl mt-2">
              Bizning maktab — bu ingliz tilini oson va qiziqarli o'rganish uchun ajoyib joy! <br />
              Tajribali o'qituvchilar va zamonaviy dasturlar yordamida siz maqsadingizga tezroq erishasiz.
          </p>
        </h2>

        <div className="flex  overflow-x-auto pb-4 gap-4">
          {teachers.map((teacher) =>(
             <div key={teacher.id} className="shrink-0 w-80 bg-white rounded-2xl shadow-md overflow-hidden">
              <img src={teacher.image} alt="teacher" className="h-110 w-full" />
             </div>
             
          ))}
        </div>
       </div>
    </div>
  ) 
}

export default Teacher