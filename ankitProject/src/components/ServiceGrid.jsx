import React from 'react';
import Card from './Card';
import '../styles/ServiceGrid.css';
import WeddingCard from '../assets/WeddingCard.jpg';
import preWeddingShoot from '../assets/preWeddingShoot.jpg';
import birthDay from '../assets/birthDay.jpg';
import corporateImage from '../assets/corporateImage.jpg';
import outDoor from '../assets/outDoor.jpg';
import droneShoot from '../assets/droneShoot.jpg';

function ServiceGrid() {
  const services = [
    {
      id: 1,
      title: 'Wedding Photography',
      description: 'Capturing the magic of your special day with stunning visuals and candid moments.',
      image: WeddingCard,
    },
    {
      id: 2,
      title: 'Pre-Wedding Shoot',
      description: 'Beautiful pre-wedding photoshoots in exotic locations to celebrate your love story.',
      image: preWeddingShoot,
    },
    {
      id: 3,
      title: 'Birthday Events',
      description: 'Fun and vibrant photography to capture all the joy and celebration of birthday moments.',
      image: birthDay,
    },
    {
      id: 4,
      title: 'Corporate Events',
      description: 'Professional coverage of corporate events, conferences, and business gatherings.',
      image: corporateImage,
    },
    {
      id: 5,
      title: 'Outdoor Photoshoots',
      description: 'Scenic outdoor photography sessions in beautiful natural landscapes and locations.',
      image: outDoor,
    },
    {
      id: 6,
      title: 'Drone Photoshoots',
      description: 'Aerial photography and videography with cutting-edge drone technology.',
      image: droneShoot,
    },
    {
      id: 7,
      title: 'Reels & Content',
      description: 'Professional short-form video content creation for social media platforms.',
      image: WeddingCard,
    },
    {
      id: 8,
      title: 'Other Services',
      description: 'Custom photography packages tailored to your unique needs and vision.',
      image: corporateImage,
    },
  ];

  return (
    <section className="services-section" id="services">
      <div className="services-header">
        <h2>Our Photography Services</h2>
        <p>Professional photography solutions for every moment of your life</p>
      </div>
      
      <div className="cards-grid">
        {services.map((service) => (
          <Card
            key={service.id}
            id={service.id}
            title={service.title}
            description={service.description}
            image={service.image}
          />
        ))}
      </div>
    </section>
  );
}

export default ServiceGrid;
