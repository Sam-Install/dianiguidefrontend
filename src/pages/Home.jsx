import React from "react";
import { FaUmbrellaBeach, FaHotel, FaCarSide, FaUtensils, FaHome } from "react-icons/fa";
import { MdEvent } from "react-icons/md";
import Trust from "../components/Trust";
import bf from "../assets/beach front.jpeg";

const Home = () => {
  return (
    <div className="mt-24">

     {/* HERO SECTION */}
<section className="w-full bg-gradient-to-r from-blue-500 to-orange-500 text-white rounded-2xl p-6 sm:p-10 flex flex-col md:flex-row items-center gap-10">

  {/* LEFT TEXT */}
  <div className="w-full max-w-xl text-center md:text-left">
    <h1 className="text-3xl sm:text-4xl font-bold leading-tight">
      Discover Diani’s Hidden Gems
    </h1>

    <p className="mt-4 text-base sm:text-lg opacity-90">
      Explore Airbnbs, hotels, beaches, restaurants, events, and experiences — all in one place.
    </p>

    {/* SEARCH BAR */}
    <div className="mt-6 bg-white rounded-full flex items-center px-3 py-2 shadow-lg w-full">
      <input
        type="text"
        placeholder="Search Airbnbs, restaurants..."
        className="flex-1 px-3 py-2 outline-none text-gray-700 text-sm sm:text-base placeholder:text-sm sm:placeholder:text-base"
      />
      <button className="bg-green-500 text-white px-4 sm:px-6 py-2 rounded-full font-medium text-sm sm:text-base">
        Search
      </button>
    </div>
  </div>

  {/* RIGHT IMAGE */}
  <div className="w-full md:w-auto flex justify-center">
    <img
      src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80"
      alt="Diani Beach"
      className="w-full max-w-[350px] sm:max-w-[380px] rounded-xl shadow-xl"
    />
  </div>

</section>

      {/* CATEGORIES SECTION */}
      <section className="mt-16">
        <h2 className="text-2xl font-bold mb-6">Explore by Category</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          <CategoryCard icon={<FaHome />} label="Airbnbs" link="/explore?type=airbnbs" />
          <CategoryCard icon={<FaHotel />} label="Hotels" link="/explore?type=hotels" />
          <CategoryCard icon={<FaUtensils />} label="Restaurants" link="/explore?type=restaurants" />
          <CategoryCard icon={<FaUmbrellaBeach />} label="Beaches" link="/explore?type=beaches" />
          <CategoryCard icon={<FaCarSide />} label="Car Hire" link="/explore?type=carhire" />
          <CategoryCard icon={<MdEvent />} label="Events" link="/explore?type=events" />
        </div>
      </section>

      {/* FEATURED LISTINGS */}
      <section className="mt-20">
        <h2 className="text-2xl font-bold mb-6">Featured Airbnbs</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <FeaturedCard
            id={1}
            image="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80"
            title="Luxury Diani Beach Villa"
            price="KSh 18,000 / night"
          />

          <FeaturedCard
            id={2}
            image={bf}
            title="Modern Oceanfront Apartment"
            price="KSh 12,500 / night"
          />

          <FeaturedCard
            id={3}
            image="https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80"
            title="Private Pool Cottage"
            price="KSh 9,800 / night"
          />
        </div>

        <div className="text-center mt-10">
          <Link
            to="/explore?type=airbnbs"
            className="px-6 py-3 bg-blue-600 text-white rounded-full font-medium hover:bg-green-400 transition"
          >
            View All Airbnbs
          </Link>
        </div>
      </section>

      <Trust />
    </div>
  );
};

export default Home;

/* COMPONENTS */
const CategoryCard = ({ icon, label, link }) => {
  return (
    <Link
      to={link}
      className="flex flex-col items-center bg-white shadow-md p-4 rounded-xl hover:shadow-lg transition"
    >
      <div className="text-3xl text-blue-400 mb-2">{icon}</div>
      <p className="font-medium">{label}</p>
    </Link>
  );
};

import { Link } from "react-router-dom";

const FeaturedCard = ({ id, image, title, price }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
      <img src={image} alt={title} className="h-48 w-full object-cover" />

      <div className="p-4">
        <h3 className="font-semibold text-lg">{title}</h3>
        <p className="text-blue-600 font-medium mt-1">{price}</p>

        <Link
          to={`/airbnb/${id}`}
          className="mt-4 block w-full text-center bg-orange-400 text-white py-2 rounded-lg hover:bg-green-400 transition"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};
