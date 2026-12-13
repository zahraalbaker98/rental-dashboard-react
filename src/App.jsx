import './App.css'
import listings from './data/listings.json'

function App() {

  return (
    <div>
      {listings.results.map((listing) => (
        <div key={listing.id}>
          <img src={listing.picture_url} alt="Picture of property"/>
          <h2>{listing.name}</h2>
          <p>Neighbourhood: {listing.neighbourhood}</p>
          <p>
            <strong>Price: </strong>
            {listing.price}
          </p>
        </div>
      ))}
    </div>
  )
}

export default App