import type { ResortListing } from "../data/data";

export default function ResortCard({
  pic,
  country,
  location,
  rating,
  price,
}: ResortListing) {
  const isHighRating = rating > 4.0;

  return (
    <div className="ResortCard">
      <img src={pic} alt={location} />
      <h2>{country}</h2>
      <h3>{location}</h3>
      
      <p className={isHighRating ? "rating high" : "rating low"}>
        {rating}★
      </p>
      
      <p className="price">${price}/night</p>
    </div>
  );
}