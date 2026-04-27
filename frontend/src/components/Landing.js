import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Landing({ user, setUser }) {
  const navigate = useNavigate();
  const [hotels, setHotels] = useState([]);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [nights, setNights] = useState(1);
  const [guests, setGuests] = useState(1);

  useEffect(() => {
    fetchHotels();
  }, []);

  const fetchHotels = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/hotels/');
      const data = await response.json();
      setHotels(data);
    } catch (error) {
      console.error('Error fetching hotels:', error);
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('token');
    navigate('/login');
  };

  const handleBookNow = (hotel) => {
    setSelectedHotel(hotel);
    setShowBookingModal(true);
  };

  const handleBooking = async () => {
    const token = localStorage.getItem('token');
    const totalPrice = selectedHotel.price_per_night * nights;
    
    try {
      const response = await fetch('http://localhost:8000/api/bookings/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          hotel: selectedHotel.id,
          nights,
          guests,
          total_price: totalPrice
        })
      });
      
      if (response.ok) {
        alert('Booking successful!');
        setShowBookingModal(false);
        setNights(1);
        setGuests(1);
      }
    } catch (error) {
      console.error('Error creating booking:', error);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1>Welcome, {user.username}!</h1>
        <button onClick={handleLogout} style={{ padding: '10px 20px', background: '#dc3545', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '5px' }}>Logout</button>
      </div>

      <h2 style={{ marginBottom: '20px' }}>Similar Hotel</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        {hotels.map(hotel => (
          <div key={hotel.id} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '15px', background: 'white' }}>
            {hotel.image && <img src={hotel.image} alt={hotel.name} style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '5px' }} />}
            <h3 style={{ margin: '10px 0' }}>{hotel.name}</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <span style={{ color: '#ffc107' }}>⭐ {hotel.rating}</span>
              <span style={{ fontSize: '20px', fontWeight: 'bold' }}>₹{hotel.price_per_night}</span>
            </div>
            <p style={{ fontSize: '12px', color: '#666', marginBottom: '10px' }}>{nights} night, {guests} guest</p>
            <div style={{ display: 'flex', gap: '10px', marginBottom: '10px', fontSize: '14px' }}>
              <span>{hotel.has_pool ? '✓ Pool' : '✗ Pool'}</span>
              <span>{hotel.has_kitchen ? '✓ Kitchen' : '✗ Kitchen'}</span>
            </div>
            <button onClick={() => handleBookNow(hotel)} style={{ width: '100%', padding: '10px', background: '#28a745', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '5px', fontWeight: 'bold' }}>📅 BOOK NOW</button>
          </div>
        ))}
      </div>

      {showBookingModal && selectedHotel && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div style={{ background: 'white', padding: '30px', borderRadius: '10px', maxWidth: '500px', width: '90%', position: 'relative' }}>
            <button onClick={() => setShowBookingModal(false)} style={{ position: 'absolute', top: '10px', right: '10px', background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer' }}>×</button>
            <h2>Book Now</h2>
            <p style={{ color: '#666', marginBottom: '20px' }}>Booking functionality<br/>Replace with your booking logic.</p>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px' }}>Hotel: {selectedHotel.name}</label>
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px' }}>Nights:</label>
              <input type="number" value={nights} onChange={(e) => setNights(parseInt(e.target.value))} min="1" style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '5px' }} />
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px' }}>Guests:</label>
              <input type="number" value={guests} onChange={(e) => setGuests(parseInt(e.target.value))} min="1" style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '5px' }} />
            </div>
            <div style={{ marginBottom: '20px', fontSize: '18px', fontWeight: 'bold' }}>
              Total: ₹{selectedHotel.price_per_night * nights}
            </div>
            <button onClick={handleBooking} style={{ width: '100%', padding: '12px', background: '#28a745', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '5px', fontWeight: 'bold' }}>OK</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Landing;
