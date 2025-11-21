import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FaUmbrellaBeach, FaHotel, FaCarSide, FaUtensils, FaHome } from "react-icons/fa";
import { MdEvent } from "react-icons/md";
import { Link } from "react-router-dom";
import cr from '../assets/car.jpeg'

const Explore = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get("type") || "airbnbs";
  const [search, setSearch] = useState("");

  const categories = [
    { name: "Airbnbs", icon: <FaHome />, type: "airbnbs" },
    { name: "Hotels", icon: <FaHotel />, type: "hotels" },
    { name: "Restaurants", icon: <FaUtensils />, type: "restaurants" },
    { name: "Beaches", icon: <FaUmbrellaBeach />, type: "beaches" },
    { name: "Car Hire", icon: <FaCarSide />, type: "carhire" },
    { name: "Events", icon: <MdEvent />, type: "events" },
  ];

  const listings = [
    { id: 1, title: "Luxury Diani Beach Villa", image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80", price: "KSh 18,000 / night", category: "airbnbs", description:"great services you can reach out by calling Diana,(number:07625552552) " },
    { id: 2, title: "Modern Oceanfront Apartment", image: "https://images.unsplash.com/photo-1560184897-4a4e4a47e7a3?auto=format&fit=crop&w=800&q=80", price: "KSh 12,500 / night", category: "airbnbs", description:"good houses , beautiful services, can book by pamels,(08282872626)" },
    { id: 3, title: "Private Pool Cottage", image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80", price: "KSh 9,800 / night", category: "airbnbs", description:"based on beach side, call patricko, (72662552424)" },
    { id: 4, title: "Diani Beach Hotel", image: "https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&w=800&q=80", price: "KSh 15,000 / night", category: "hotels", description: "best diani hotel , baons(99277625)" },
    { id: 5, title: "Seaside Restaurant", image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=800&q=80", price: "From KSh 800 / meal", category: "restaurants", description:"beautiful food , can order through mimi, at mimi@gmail" },
    { id: 6, title: "Car Hire - Services", image:cr, price: "KSh 3,500 / day", category: "carhire" , description:"car hire services reach out to:danilo,(99999999999)"},
    { id: 7, title: "Diani Beach Festival", image: "https://images.unsplash.com/photo-1505678261036-a3fcc5e884ee?auto=format&fit=crop&w=800&q=80", price: "From KSh 500 / ticket", category: "events", description:"currently none" },
    { id: 8, title: "White Sand Beach", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80", price: "Free", category: "beaches", description: "book a call , o626266262" },
  ];

  const filteredListings = listings.filter(
    (item) =>
      item.category === categoryParam &&
      item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="mt-24 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl md:text-4xl font-bold mb-6 text-center">Explore Diani</h1>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-4 mb-6">
        {categories.map((cat) => (
          <button
            key={cat.type}
            onClick={() => setSearchParams({ type: cat.type })}
            className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium transition ${
              categoryParam === cat.type
                ? "bg-green-500 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {cat.icon} {cat.name}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="flex justify-center mb-8">
        <input
          type="text"
          placeholder={`Search ${categoryParam}...`}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md px-4 py-2 rounded-full border outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Listings Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredListings.length > 0 ? (
          filteredListings.map((item) => (
            <ListingCard
              key={item.id}
              id={item.id}
              title={item.title}
              image={item.image}
              price={item.price}
              description={item.description}
            />
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500">No {categoryParam} found.</p>
        )}
      </div>
    </div>
  );
};

export default Explore;

/* Listing Card */
const ListingCard = ({ id, title, image, price, description }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
      <img src={image} alt={title} className="h-48 w-full object-cover" />
      <div className="p-4">
        <h3 className="font-semibold text-lg">{title}</h3>
        <p className="text-green-400 font-medium mt-1">{price}</p>
        <p className="text-gray-600 font-medium mt-3">{description}</p>
        <Link
          to={`/explore-details/${id}`}
          className="mt-4 w-full bg-orange-400 text-white py-2 rounded-lg hover:bg-blue-700 inline-block text-center"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};
