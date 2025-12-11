import React from 'react';

export default function ProductCard({ title, price, img, category, description }) {
  return (
    <div className="card">
      <img
        src={img || "https://via.placeholder.com/200"}
        alt={title}
      />

      <div className="card-content">
        <h3>{title}</h3>
        <p><strong>Price:</strong> {price}</p>

        <p><strong>Category:</strong> {category}</p>

        <p style={{ opacity: 0.8 }}>
          <strong>Description:</strong> {description}
        </p>
      </div>
    </div>
  );
}




// import React from 'react';

// export default function ProductCard({ title, price, img, catagory }) {
//   return (
//     <div className="card">
//       <img src={img} alt={title} />
//       <div className="card-content">
//         <h3>{title}</h3>
//         <p>{price}</p>
//         <p>{catagory}</p>
//       </div>
//     </div>
//   );
// }
