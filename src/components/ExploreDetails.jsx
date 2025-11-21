import React, { useState } from "react";
import { useParams } from "react-router-dom";

const ExploreDetails = () => {
  const { id } = useParams();

  // Full listings array — works for all categories
  const listings = [
    {
      id: 1,
      title: "Luxury Diani Beach Villa",
      price: "KSh 18,000 / night",
      images: [
        "https://images.unsplash.com/photo-1580587771525-78b9dba3b914",
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
        "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
        "https://images.unsplash.com/photo-1507089947368-19c1da9775ae",
      ],
      description:
        "A luxurious beachfront villa offering ocean views, private pool, and full privacy.",
    },
    {
      id: 2,
      title: "Modern Oceanfront Apartment",
      price: "KSh 12,500 / night",
      images: [
        "https://images.unsplash.com/photo-1560184897-4a4e4a47e7a3",
        "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba",
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
        "https://images.unsplash.com/photo-1576675780593-74c2e4c8d9f2",
      ],
      description:
        "A modern apartment with ocean views, fast WiFi, and beach access.",
    },
    {
      id: 3,
      title: "Private Pool Cottage",
      price: "KSh 9,800 / night",
      images: [
        "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
        "https://images.unsplash.com/photo-1507089947368-19c1da9775ae",
        "https://images.unsplash.com/photo-1560347876-53d33f18c3a0",
        "https://images.unsplash.com/photo-1560347876-abcdef123456",
      ],
      description:
        "Cozy cottage with a private pool, peaceful environment, perfect for couples.",
    },
    {
      id: 4,
      title: "Diani Beach Hotel",
      price: "KSh 15,000 / night",
      images: [
        "https://images.unsplash.com/photo-1560343090-f0409e92791a",
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba",
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
      ],
      description:
        "A beautiful hotel right on Diani Beach with modern amenities and comfortable rooms.",
    },
    {
      id: 5,
      title: "Seaside Restaurant",
      price: "From KSh 800 / meal",
      images: [
        "https://images.unsplash.com/photo-1525755662778-989d0524087e",
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        "https://images.unsplash.com/photo-1560347876-53d33f18c3a0",
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
      ],
      description:
        "Enjoy fresh seafood and ocean views at this top-rated seaside restaurant.",
    },
    {
      id: 6,
      title: "Car Hire - SUV",
      price: "KSh 3,500 / day",
      images: [
        "https://images.unsplash.com/photo-1603755024702-8824b6e3e76f",
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
        "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
      ],
      description:
        "Rent a reliable SUV for exploring Diani and surrounding areas at your own pace.",
    },
    {
      id: 7,
      title: "Diani Beach Festival",
      price: "From KSh 500 / ticket",
      images: [
        "https://images.unsplash.com/photo-1505678261036-a3fcc5e884ee",
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        "https://images.unsplash.com/photo-1525755662778-989d0524087e",
        "https://images.unsplash.com/photo-1560347876-53d33f18c3a0",
      ],
      description:
        "Join the lively Diani Beach Festival with music, dance, and cultural events.",
    },
    {
      id: 8,
      title: "White Sand Beach",
      price: "Free",
      images: [
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba",
        "https://images.unsplash.com/photo-1560347876-53d33f18c3a0",
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
      ],
      description:
        "Relax on the pristine White Sand Beach, enjoy swimming and sunbathing for free.",
    },
  ];

  const item = listings.find((l) => l.id === parseInt(id));
  const [mainImage, setMainImage] = useState(item?.images[0]);

  if (!item) return <div className="mt-24 p-5">Listing Not Found</div>;

  return (
    <div className="mt-24 p-5 flex flex-col lg:flex-row gap-8">
      {/* Images Section */}
      <div className="flex-1">
        {/* Main Image */}
        <img
          src={mainImage}
          alt={item.title}
          className="w-full h-96 object-cover rounded-xl shadow-lg"
        />

        {/* Thumbnails */}
        <div className="grid grid-cols-4 gap-2 mt-4">
          {item.images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`${item.title}-${index}`}
              className={`h-20 w-full object-cover rounded-lg cursor-pointer border-2 ${
                mainImage === img ? "border-blue-500" : "border-transparent"
              }`}
              onClick={() => setMainImage(img)}
            />
          ))}
        </div>
      </div>

      {/* Description Section */}
      <div className="flex-1 flex flex-col justify-start">
        <h1 className="text-3xl font-bold">{item.title}</h1>
        <p className="text-green-600 text-xl mt-2">{item.price}</p>
        <p className="mt-6 text-gray-700">{item.description}</p>
      </div>
    </div>
  );
};

export default ExploreDetails;
