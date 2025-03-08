import { useState } from "react";
import Shorcode from "../Shorcode";
import { FaTimes} from "react-icons/fa";
import { LuSearchCheck } from "react-icons/lu";
import { FaCaretRight } from "react-icons/fa6";
import { FaCaretLeft } from "react-icons/fa6";

const Gallery = () => {
  const images = [
    {
      id: 1,
      src: "homeGallery1.jpg",
      alt: "Image 1",
    },
    {
      id: 2,
      src: "homeGallery2.jpg",
      alt: "Image 2",
    },
    {
      id: 3,
      src: "homeGallery3.jpg",
      alt: "Image 3",
    },
    {
      id: 4,
      src: "homeGallery4.jpg",
      alt: "Image 4",
    },
    {
      id: 5,
      src: "homeGallery5.jpg",
      alt: "Image 5",
    },
    {
      id: 6,
      src: "homeGallery6.jpg",
      alt: "Image 6",
    },
    {
      id: 7,
      src: "homeGallery7.jpg",
      alt: "Image 7",
    },
  ];

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openModal = (index) => {
    setCurrentIndex(index);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const prevImage = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const nextImage = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <section className="py-20">
      <div className="container mx-auto px-2">
        <Shorcode
          heading1={"Make Your Tour More Pleasure"}
          heading2={"Recent Gallery"}
        />
        <div className=" grid 2xl:grid-cols-5 xl:grid-cols-5 lg:grid-cols-5 md:grid-cols-4 sm:grid-cols-3 grid-cols-1 w-full  gap-5 justify-center items-center mt-10">
          <div className=" gap-4">
            <div
              className="relative overflow-hidden rounded-xl shadow-lg group"
              key={images[0].id}
            >
              <img
                src={images[0].src}
                alt={images[0].alt}
                className="object-cover w-full h-64"
              />
              <div className="absolute inset-0 bg-[rgba(12,12,12,0.51)] bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                <button
                  className="text-white text-2xl p-3 rounded-full bg-gray-800 hover:bg-gray-700"
                  onClick={() => openModal(0)}
                >
                  <LuSearchCheck />
                </button>
              </div>
            </div>
          </div>
          <div className=" gap-4">
            {images.slice(1, 3).map((image, index) => (
              <div
                className="relative overflow-hidden rounded-xl shadow-lg group my-5"
                key={image.id}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="object-cover w-full h-64"
                />
                <div className="absolute inset-0 bg-[rgba(12,12,12,0.51)] bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                  <button
                    className="text-white text-2xl p-3 rounded-full bg-gray-800 hover:bg-gray-700"
                    onClick={() => openModal(index + 1)}
                  >
                    <LuSearchCheck />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className=" gap-4">
            <div
              className="relative overflow-hidden rounded-xl shadow-lg group items-center"
              key={images[3].id}
            >
              <img
                src={images[3].src}
                alt={images[3].alt}
                className="object-cover w-full h-96"
              />
              <div className="absolute inset-0 bg-[rgba(12,12,12,0.51)] bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                <button
                  className="text-white text-2xl p-3 rounded-full bg-gray-800 hover:bg-gray-700"
                  onClick={() => openModal(3)}
                >
                  <LuSearchCheck />
                </button>
              </div>
            </div>
          </div>
          <div className=" gap-4">
            {images.slice(4, 6).map((image, index) => (
              <div
                className="relative overflow-hidden rounded-xl shadow-lg group my-5"
                key={image.id}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="object-cover w-full h-64"
                />
                <div className="absolute inset-0 bg-[rgba(12,12,12,0.51)] bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                  <button
                    className="text-white text-2xl p-3 rounded-full bg-gray-800 hover:bg-gray-700"
                    onClick={() => openModal(index + 4)}
                  >
                    <LuSearchCheck />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className=" gap-4">
            <div
              className="relative overflow-hidden rounded-xl shadow-lg group"
              key={images[6].id}
            >
              <img
                src={images[6].src}
                alt={images[6].alt}
                className="object-cover w-full h-64"
              />
              <div className="absolute inset-0 bg-[rgba(12,12,12,0.51)] bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <button
                  className="text-white text-2xl p-3 rounded-full bg-gray-800 hover:bg-gray-700"
                  onClick={() => openModal(6)}
                >
                  <LuSearchCheck />
                </button>
              </div>
            </div>
          </div>
        </div>

        {isModalOpen && (
          <div className="fixed inset-0 bg-[rgba(6,5,5,0.87)] bg-opacity-90 z-50 flex items-center justify-center">
            <button
              className="absolute top-4 right-4 text-[#ffffff93] hover:text-[#fff] text-xl p-2 font-normal"
              onClick={closeModal}
            >
              <FaTimes />
            </button>
            <button
              className="absolute left-4 text-secandari text-2xl p-2"
              onClick={prevImage}
            >
              <FaCaretLeft />
            </button>
            <img
              src={images[currentIndex].src}
              alt={images[currentIndex].alt}
              className=" 2xl:h-[450px] xl:h-[450px] md:h-[400px] lg:h-[450px] sm:h-[380px] h-[300px] 2xl:w-[600px] xl:w-[600px] lg:w-[600px] md:w-[500px] sm:w-[480px]  w-[340px] cursor-pointer rounded-md object-cover"
            />
            <button
              className="absolute right-4 text-secandari text-2xl p-2"
              onClick={nextImage}
            >
              <FaCaretRight />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery;
