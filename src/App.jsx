import './App.css';
import { useState } from "react";
import listingsData from './data/listings.json';

function App() {

	const [listings, setListings] = useState(listingsData.results);

	const deleteListing = (id) => {
		setListings(listings.filter(listing => (id !== listing.id)));
	}

  return (
    <div>
      {listings.map((listing) => (
        <div key={listing.id}>      
					<img src={listing.picture_url} alt="Picture of property"/>
          <h2>{listing.name}</h2>
          <p>
						Neighbourhood: {listing.neighbourhood}
						{listing.neighbourhood === null && " Information not available :("}
					</p>
          <p>
            <strong>Price: </strong>
						{listing.price}

						{/* I will prob also explain this in the slack gc, but, all of this mess is just so that, since the prices are strings in the JSON file, 
						we remove the dollar sign from them, turn the string into a number and then we can actually have little labels render conditionally c: */}
						{listing.price !== null && Number(listing.price.slice(1)) < 100 && " [Budget friendly]"}
						{listing.price !== null && Number(listing.price.slice(1)) > 200 && " [Higher budget]"}
						{listing.price === null && " Price not available :("}
					</p>
					<button onClick={() => deleteListing(listing.id)}> Delete </button>
        </div>
			))}
    </div>
  )
}

export default App
