function List({ listings, deleteListing }) {
  return (
    <div>
      {listings.map((listing) => (
        <div key={listing.id}>
          <img src={listing.picture_url} alt="Picture of property" />

          <h2>{listing.name}</h2>

          <p>
            Neighbourhood: {listing.neighbourhood}
            {listing.neighbourhood === null && " Information not available :("}
          </p>

          <p>
            <strong>Price: </strong>
            {listing.price}
            {listing.price !== null && Number(listing.price.slice(1)) < 100 && " [Budget friendly]"}
            {listing.price !== null && Number(listing.price.slice(1)) > 200 && " [Higher budget]"}
            {listing.price === null && " Price not available :("}
          </p>

          <button onClick={() => deleteListing(listing.id)}> Delete </button>
        </div>
      ))}
    </div>
  );
}

export default List;
