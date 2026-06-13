const students=[
  {
    "id":1,
    "name":"Ulug'bek",
    "video_url":"pTey4I0tXvY"
  },
  {
    "id":2,
    "name":"Nabijon",
    "video_url":"N0DX_eVkZn4"
  },
   {
    "id":3,
    "name":"Shaxruz",
    "video_url":"BnvZlHolMl0"
  },
   {
    "id":4,
    "name":"Diyorbek",
    "video_url":"MxRM2WDbozg"
  },
   {
    "id":5,
    "name":"Sirojiddin",
    "video_url":"x6WHaAt9Ouo"
  },
]

function FeedbackStudent() {
  return (
    <div className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-[#28004D] text-center font-bold text-5xl mb-10">
          O'quvchilarning fikrlari
        </h2>
        <div className="flex gap-6 overflow-x-auto pb-4">
          {students.map((student) => (
            <div key={student.id} className="relative w-80 shrink-0">
              <iframe
                className="w-full h-[450px] rounded-2xl"
                src={`https://www.youtube-nocookie.com/embed/${student.video_url}`}
                title={student.name}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
              <button className="absolute bottom-10 left-1/2 -translate-x-1/2 text-black bg-amber-50 text-md py-3 px-8 rounded-2xl">
                {student.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default FeedbackStudent