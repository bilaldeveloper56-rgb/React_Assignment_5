import React, { useState } from "react";

const Product = ({image, title, description}) => {
  const [like, setLike] = useState(0);
//   const developers = [
//     {
//       id: "1",
//       name: "Bilal",
//       profession: "Frontend Developer",
//       experience: "2 years",
//       bio: "Passionate about building modern web interfaces.",
//       image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
//     },
//     {
//       id: "2",
//       name: "Ali",
//       profession: "React Developer",
//       experience: "3 years",
//       bio: "Building scalable and fast web applications.",
//       image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a",
//     },
//     {
//       id: "3",
//       name: "Faheem",
//       profession: "UI Developer",
//       experience: "1 years",
//       bio: "Focused on modern UI and user experience.",
//       image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
//     },
//   ];
  function handleLike() {
    setLike(like + 1);
  }
  return (
      <div className="w-[20%] bg-white rounded flex flex-col gap-2 px-3 py-4 text-center hover:shadow-2xl">
      <img className=" m-auto rounded h-40 w-100" src={image} alt="" />
      <h1 className="font-bold">{title}</h1>
      <hr />
      <p>{description}</p>
      <div>
      <button onClick={handleLike} className="border bg-blue-700 text-white rounded py-1  px-4 hover:bg-blue-900 hover:cursor-pointer">
       Like
      </button>
      <p>{like}</p>

      </div>
    </div>
  );
};

export default Product;
