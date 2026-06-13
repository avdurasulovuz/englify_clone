const results =[
  {
    "id":1,
    "name":"KOBULOV ABU BAKR",
    "image":"./src/assets/Abu.webp"
  },
  {
    "id":2,
    "name":"SHARIPOV AKMALJON",
    "image":"./src/assets/Aminjon.webp"
  },
  {
    "id":3,
    "name":"SALOKHOV JAKHONGIR",
    "image":"./src/assets/Jahongir.webp"
  },
  {
    "id":4,
    "name":"DONIYOROV NAZIRBEK",
    "image":"./src/assets/Nazarbek.webp"
  },
  {
    "id":5,
    "name":"JO'RABOYEV JAVOHIR",
    "image":"./src/assets/Javohir.webp"
  },
  {
    "id":6,
    "name":"MIRZAEV ERALI",
    "image":"./src/assets/Erali.webp"
  },
     {
    "id":7,
    "name":"BAZARBAYEV BABURBEK",
    "image":"./src/assets/Baburbek.webp"
  },
]


function StudentResult() {
  return (
    <div className="py-16 pb-34 bg-[#F5F6FA]">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-[#28004D] text-center font-bold text-5xl mb-10 mx-24">
          O'quvchilarimizning natijalari💣
        </h2>

        <div className="flex gap-6 overflow-x-auto pb-4">
          {results.map((result) => (
            <div key={result.id} className="shrink-0 w-64 bg-white rounded-2xl shadow-md overflow-hidden">
              <img src={result.image} alt={result.name} />
              <p className="text-center font-bold text-[#28004D] py-3 text-sm">
                {result.name}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}
export default StudentResult