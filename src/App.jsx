import { useState } from "react"

const Card = ({title, rating, actors}) => {
  const [hasLiked, setHasLiked] = useState(false);
  return(
    <div className="card">
      <h2>{title}</h2>
      <p>Rating: {rating}</p>
      <h3>Actors:</h3>
      <ul>
        {actors.map((actor, index) => (
          <li key={index}>{actor}</li>
        ))}
      </ul>

      <button onClick={() => setHasLiked(!hasLiked)}>
        {hasLiked ? "Unlike" : "Like"}
      </button>
    </div>
  )
}

const App = () => {

  
  return(
    <div className="card-container">
    <Card title="Star Wars" rating={4.5} actors={["Mark Hamill", "Harrison Ford"]} />
    <Card title="Avatar" rating={4.7} actors={["Sam Worthington", "Zoe Saldana"]} />
    <Card title="The Lion King" rating={4.8} actors={["Matthew Broderick", "Jeremy Irons"]} />
    </div>
    
  )
  
}

export default App
