import ListItem from "./ListItem.jsx";

function List({ listings, deleteListing }) {
  return (
    <div>
      {listings.map((listing) => (
        <ListItem key={listing.id} listing={listing} deleteListing={deleteListing} />
      ))}
    </div>
  );
}

export default List;
