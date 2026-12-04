import React from 'react'

function Cards({name, image, price}) {
  return (
    <div className="d-flex justify-content-center border-radius-3" style={{width: '18rem'}}>
      <div className="card m-2 p-2 border rounded shadow border-radius-3" style={{width: '18rem'}}>
      <h2 className="mb-2 text-center">{name}</h2>
      <img src={image} alt={name} />
      <p>Price: ${price}</p>
    </div>
    </div>
  )
}

export default Cards
