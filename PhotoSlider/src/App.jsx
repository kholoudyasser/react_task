import { useState, useEffect } from "react";

export default function PhotoSlider() {
  const images = [
    "https://picsum.photos/id/1015/600/400",
    "https://picsum.photos/id/1016/600/400",
    "https://picsum.photos/id/1018/600/400",
    "https://picsum.photos/id/1019/600/400",
  ];

  const [index, setIndex] = useState(0);

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 3000);

    return () => clearInterval(timer); 
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div className="relative w-[600px] h-[400px] overflow-hidden rounded-2xl shadow-lg">
        <img
          src={images[index]}
          alt="slider"
          className="w-full h-full object-cover transition-all duration-500"
        />

        <button
          onClick={prevSlide}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 text-white px-3 py-1 rounded-full"
        >
          ❮
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 text-white px-3 py-1 rounded-full"
        >
          ❯
        </button>
      </div>

      
    <div className="flex gap-2 mt-3">
  {images.map((_, i) => (
    <span
      key={i}
      onClick={() => setIndex(i)}
      className={`w-3 h-3 rounded-full cursor-pointer ${
        i === index ? "bg-blue-500" : "bg-gray-300"
      }`}
    ></span>
  ))}
</div>
    </div>
  );
}
