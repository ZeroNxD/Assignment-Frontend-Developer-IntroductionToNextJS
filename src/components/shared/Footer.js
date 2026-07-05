const Footer = () => {
  const date = new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric"
  })

  return (
    <div className="w-full mt-auto bg-gray-600 flex p-6 justify-center items-center text-center text-white tracking-wider font-semibold">
        <h1>
          @ Assignment Frontend Bootcamp Sesi 7 | Kevin Petersen | 2602136713 | {date}
        </h1>
    </div>
  )
}

export default Footer