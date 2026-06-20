import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../styles/ServiceDetail.css';
import WeddingCard from '../assets/WeddingCard.jpg';
import preWeddingShoot from '../assets/preWeddingShoot.jpg';
import birthDay from '../assets/birthDay.jpg';
import corporateImage from '../assets/corporateImage.jpg';
import outDoor from '../assets/outDoor.jpg';
import droneShoot from '../assets/droneShoot.jpg';

function ServiceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const serviceDetails = {
    1: {
      title: 'Wedding Photography',
      description: 'We specialize in capturing the essence of your wedding day with stunning visuals and candid moments that tell your unique love story.',
      longDescription: `Your wedding day is one of the most important moments of your life. Our expert photographers are dedicated to capturing every precious detail – from the nervous smile before walking down the aisle to the joyful tears during the first dance. We understand the importance of preserving these memories forever.

With over 10+ years of experience in wedding photography, we offer:
• Pre-wedding consultations to understand your vision
• Candid and posed shots covering all important moments
• Professional editing and color grading
• Albums and digital copies
• Drone shots of venue and ceremonies (if weather permits)`,
      features: [
        'Full Day Coverage (8-10 hours)',
        '2-4 Professional Photographers',
        'Candid & Posed Shots',
        'Drone Photography Available',
        'Professional Editing',
        'Digital & Print Albums',
        'Unlimited Shots'
      ],
      pricing: 'Starting from ₹50,000',
      image: WeddingCard
    },
    2: {
      title: 'Pre-Wedding Shoot',
      description: 'Beautiful pre-wedding photoshoots in exotic locations to celebrate your love story with stunning backdrops.',
      longDescription: `Pre-wedding shoots are a perfect way to celebrate your engagement and create beautiful memories together. We specialize in romantic, creative photoshoots in scenic locations that reflect your personality and love story.

Our pre-wedding packages include:
• Location scouting and planning
• Creative posing and styling guidance
• Traditional and contemporary shoots
• Multiple outfit changes
• Professional make-up and styling assistance
• Cinematic video coverage available
• Same-day highlight video creation`,
      features: [
        '4-6 Hours Session',
        'Multiple Locations',
        'Outfit Changes (3-4)',
        'Professional Styling',
        'Cinematic Video Option',
        'Quick Edit Video Same Day',
        '500+ Digital Images'
      ],
      pricing: 'Starting from ₹25,000',
      image: preWeddingShoot
    },
    3: {
      title: 'Birthday Events',
      description: 'Fun and vibrant photography to capture all the joy and celebration of birthday moments.',
      longDescription: `Birthday celebrations are full of joy, laughter, and memorable moments. We capture the essence of your special day with vibrant, candid photography that brings back all the happiness whenever you view them.

Perfect for:
• Children's birthday parties
• Adult birthday celebrations
• Milestone birthdays
• Themed birthday events
• Family gatherings

Our approach includes:
• Candid moments throughout the event
• Group photos and family portraits
• Cake-cutting highlights
• Decorated venue shots
• Guest interactions
• Fast turnaround editing
• Digital delivery within 3-4 days`,
      features: [
        '4-8 Hours Coverage',
        'Candid & Group Photos',
        'Cake Cutting Highlights',
        'Themed Backdrops',
        'Same-Day Highlight Video',
        'Quick Turnaround',
        'Easy Online Gallery'
      ],
      pricing: 'Starting from ₹10,000',
      image: birthDay
    },
    4: {
      title: 'Corporate Events',
      description: 'Professional coverage of corporate events, conferences, and business gatherings.',
      longDescription: `Professional event photography that captures the energy and essence of your corporate gatherings. From conferences and seminars to product launches and corporate parties, we document your business moments with professionalism and creativity.

Corporate packages perfect for:
• Conferences and seminars
• Product launches
• Corporate parties and celebrations
• Team building events
• Award ceremonies
• Business meetings and discussions

We deliver:
• Professional coverage throughout the event
• Candid and formal shots
• Executive portraits
• Attendee interactions
• Venue and decoration highlights
• Quick turnaround on images
• Professional retouching
• Digital delivery and online gallery`,
      features: [
        'Full Event Coverage',
        'Multiple Photographers',
        'Formal & Candid Shots',
        'Executive Portraits',
        'Professional Retouching',
        'Quick Turnaround',
        'Print Ready Images'
      ],
      pricing: 'Starting from ₹30,000',
      image: corporateImage
    },
    5: {
      title: 'Outdoor Photoshoots',
      description: 'Scenic outdoor photography sessions in beautiful natural landscapes and locations.',
      longDescription: `Nature provides the perfect backdrop for stunning photography. Our outdoor photoshoots take advantage of natural lighting and scenic locations to create breathtaking images.

Outdoor shoot options:
• Mountain and hill stations
• Beach and water locations
• Forest and garden settings
• Desert landscapes
• Urban architecture backdrops
• Custom location scouting

Each session includes:
• Professional guidance on posing
• Multiple outfit changes allowed
• Location scouting and planning
• Golden hour shoots for best lighting
• Drone shots for aerial perspectives
• Professional color grading
• Fast turnaround on edited images
• High-resolution digital delivery`,
      features: [
        '3-4 Hours Session',
        'Multiple Locations',
        'Golden Hour Timing',
        'Drone Coverage',
        'Professional Poses',
        'Outfit Changes',
        '300+ Images'
      ],
      pricing: 'Starting from ₹15,000',
      image: outDoor
    },
    6: {
      title: 'Drone Photoshoots',
      description: 'Aerial photography and videography with cutting-edge drone technology.',
      longDescription: `Experience your events and locations from a whole new perspective with our professional drone photography and videography services. Perfect for properties, events, and creating stunning aerial content.

Drone services include:
• High-quality aerial photography
• 4K drone videography
• Property and real estate shots
• Event venue coverage
• Wedding ceremony aerials
• Location scouting from above
• Cinematic drone videos
• License and insurance covered

Perfect for:
• Real estate properties
• Wedding ceremonies
• Event venue overviews
• Corporate gatherings
• Tourism and travel
• Product launches
• Environmental documentation`,
      features: [
        '4K Video Quality',
        'Licensed Drone Operator',
        'Professional Editing',
        'Cinematic Footage',
        'Multiple Camera Angles',
        'Weather Approved',
        'Safe & Insured'
      ],
      pricing: 'Starting from ₹20,000',
      image: droneShoot
    },
    7: {
      title: 'Reels & Content Creation',
      description: 'Professional short-form video content creation for social media platforms.',
      longDescription: `In today's digital world, short-form video content is king. We create engaging, high-quality reels and content for Instagram, YouTube Shorts, TikTok, and other social media platforms.

Content creation services:
• Instagram Reels (15-60 seconds)
• YouTube Shorts creation
• TikTok content production
• Behind-the-scenes videos
• Product showcase videos
• Testimonial videos
• Wedding highlight reels
• Event recap videos
• Trending audio integration
• Professional color grading and effects

Benefits of our content:
• Increased social media engagement
• Professional quality production
• Trend-focused content
• Fast turnaround delivery
• Multi-platform optimization
• Viral potential
• Audience engagement boost`,
      features: [
        'High-Quality Production',
        'Professional Editing',
        'Trending Audio',
        'Color Grading',
        'Text & Captions',
        'Multi-Platform Formats',
        'Fast Delivery'
      ],
      pricing: 'Starting from ₹5,000',
      image: WeddingCard
    },
    8: {
      title: 'Other Services',
      description: 'Custom photography packages tailored to your unique needs and vision.',
      longDescription: `We offer customized photography solutions for any unique event or project that doesn't fit our standard packages. Our flexible approach ensures we can meet your specific needs.

Custom services available:
• Fashion and portrait photography
• Product photography
• Food and lifestyle photography
• Real estate photography
• Baby and maternity shoots
• Graduation and milestone events
• Music and concert photography
• Workshop and seminar coverage
• Customized packages
• Special effects and editing

How it works:
• Initial consultation to understand your needs
• Customized proposal and quote
• Dedicated team assignment
• Creative collaboration throughout
• Professional delivery of final product
• Unlimited revisions until satisfaction

We're flexible with timing, location, and creative direction to ensure we capture exactly what you envision.`,
      features: [
        'Fully Customizable',
        'Flexible Timings',
        'Creative Collaboration',
        'Professional Quality',
        'Unlimited Revisions',
        'Dedicated Team',
        'Satisfaction Guaranteed'
      ],
      pricing: 'Custom Quote Available',
      image: corporateImage
    }
  };

  const service = serviceDetails[id];

  if (!service) {
    return <div className="error-page">Service not found</div>;
  }

  return (
    <div className="service-detail">
      <button className="back-button" onClick={() => navigate('/')}>
        ← Back to Home
      </button>

      <div className="detail-header">
        <img src={service.image} alt={service.title} className="detail-image" />
        <h1>{service.title}</h1>
      </div>

      <div className="detail-content">
        <section className="description-section">
          <h2>About This Service</h2>
          <p className="intro-description">{service.description}</p>
          <div className="long-description">
            {service.longDescription.split('\n').map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section className="features-section">
          <h2>What's Included</h2>
          <div className="features-list">
            {service.features.map((feature, index) => (
              <div key={index} className="feature-item">
                <span className="feature-icon">✓</span>
                <span className="feature-text">{feature}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="pricing-section">
          <h2>Pricing</h2>
          <div className="price-box">
            <p className="price-text">{service.pricing}</p>
            <p className="price-note">*Final price depends on specific requirements and duration</p>
          </div>
        </section>

        <section className="contact-section">
          <h2>Ready to Book?</h2>
          <p>Get in touch with us to discuss your project and customize a package that works for you.</p>
          <div className="contact-buttons">
            <a href="tel:7007475280" className="contact-btn phone-btn">
              📱 Call Now
            </a>
            <a href="mailto:ankit@gmail.com" className="contact-btn email-btn">
              📧 Email Us
            </a>
            <a href="https://wa.me/7007475280" className="contact-btn whatsapp-btn" target="_blank" rel="noopener noreferrer">
              💬 WhatsApp
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}

export default ServiceDetail;
