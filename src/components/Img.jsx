import image from "../images/image.jpeg"

function Img () {
    return (
        <>
        <div className="w-70 flex justify-items-center mb-10"> 
        <img src= {image} alt="" className="w-full h-full p-8"  />
        </div>
        </>
    )
}

export default Img;