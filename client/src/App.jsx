import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = `${import.meta.env.VITE_API_URL}/coffees`;

function App() {
  const [coffees, setCoffees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [votingId, setVotingId] = useState(null);

  const fetchCoffees = async () => {
    try {
      const response = await axios.get(API_URL);
      setCoffees(response.data);
    } catch (error) {
      console.error("Error fetching coffees:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCoffees();
  }, []);

  const handleVote = async (id) => {
    try {
      setVotingId(id);

      const response = await axios.post(`${API_URL}/${id}/vote`);

      const updatedCoffee = response.data;

      setCoffees((previousCoffees) =>
        previousCoffees
          .map((coffee) =>
            coffee._id === updatedCoffee._id
              ? updatedCoffee
              : coffee
          )
          .sort((a, b) => b.votes - a.votes)
      );
    } catch (error) {
      console.error("Error voting:", error);
    } finally {
      setVotingId(null);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="loader"></div>
        <p>Loading coffees...</p>
      </div>
    );
  }

  const totalVotes = coffees.reduce(
    (total, coffee) => total + coffee.votes,
    0
  );

  const topCoffee = coffees.length > 0 ? coffees[0] : null;

  return (
    <div className="app">

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          ☕ CoffeeRate
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#coffees">Coffees</a>
          <a href="#ranking">Ranking</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="badge">
            ☕ Community Coffee Rating
          </span>

          <h1>
            Discover Your
            <span> Favorite Coffee</span>
          </h1>

          <p>
            Explore delicious coffees, vote for your favorite,
            and see which coffee is loved the most by everyone.
          </p>

          <a href="#coffees" className="hero-button">
            Explore Coffees ↓
          </a>
        </div>
      </section>

      {/* Statistics */}
      <section className="stats">
        <div className="stat-card">
          <span>☕</span>
          <div>
            <h3>{coffees.length}</h3>
            <p>Coffee Choices</p>
          </div>
        </div>

        <div className="stat-card">
          <span>⭐</span>
          <div>
            <h3>{totalVotes}</h3>
            <p>Total Votes</p>
          </div>
        </div>

        <div className="stat-card">
          <span>🏆</span>
          <div>
            <h3>{topCoffee ? topCoffee.name : "N/A"}</h3>
            <p>Top Rated</p>
          </div>
        </div>
      </section>

      {/* Coffee Section */}
      <section className="coffee-section" id="coffees">
        <div className="section-heading">
          <span>OUR COLLECTION</span>
          <h2>Rate Your Favorite</h2>
          <p>
            Choose a coffee and cast your vote.
            Every vote helps determine the community favorite.
          </p>
        </div>

        <div className="coffee-container">
          {coffees.map((coffee, index) => (
            <div className="coffee-card" key={coffee._id}>

              <div className="image-wrapper">
                <img
                  src={coffee.image}
                  alt={coffee.name}
                />

                {index === 0 && coffee.votes > 0 && (
                  <span className="top-badge">
                    🏆 #1
                  </span>
                )}
              </div>

              <div className="card-content">
                <h2>{coffee.name}</h2>

                <p className="description">
                  {coffee.description}
                </p>

                <div className="vote-info">
                  <div>
                    <span>Rating Votes</span>
                    <strong>⭐ {coffee.votes}</strong>
                  </div>

                  <button
                    onClick={() => handleVote(coffee._id)}
                    disabled={votingId === coffee._id}
                  >
                    {votingId === coffee._id
                      ? "Voting..."
                      : "Vote ☕"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Ranking */}
      <section className="ranking-section" id="ranking">
        <div className="section-heading">
          <span>COMMUNITY CHOICE</span>
          <h2>🏆 Coffee Ranking</h2>
          <p>
            See which coffees are currently leading the votes.
          </p>
        </div>

        <div className="ranking-list">
          {coffees.map((coffee, index) => (
            <div className="ranking-item" key={coffee._id}>
              <div className="rank-number">
                #{index + 1}
              </div>

              <img
                src={coffee.image}
                alt={coffee.name}
              />

              <div className="rank-info">
                <h3>{coffee.name}</h3>
                <p>{coffee.description}</p>
              </div>

              <div className="rank-votes">
                ⭐ {coffee.votes}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer>
        <h2>☕ CoffeeRate</h2>

        <p>
          Vote. Rate. Discover your perfect coffee.
        </p>

        <p className="copyright">
          © 2026 CoffeeRate. All rights reserved.
        </p>
      </footer>

    </div>
  );
}

export default App;