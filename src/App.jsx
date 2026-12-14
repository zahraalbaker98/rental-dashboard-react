import './App.css';
import { useState } from "react";
import listingsData from './data/listings.json';
import List from './components/List';

function App() {

	const [listings, setListings] = useState(listingsData.results);

	const deleteListing = (id) => {
		setListings(listings.filter(listing => (id !== listing.id)));
	}

  return (
    <div>
       <List listings={listings} deleteListing={deleteListing} />
  
    </div>
  )
}

export default App
