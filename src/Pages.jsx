import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API = "https://nutrify-clone-backend.onrender.com/api";

function Foods() {
  const [foods, setFoods] = useState([]);
  const [search, setSearch] = useState("");
  const [qty, setQty] = useState({});
  const token = localStorage.getItem("Token");
  const userId = localStorage.getItem("userId");

  const loadFoods = useCallback(async () => {
    try {
      const res = await axios.get(API + "/foods/foods", { headers: { Authorization: "Bearer " + token } });
      setFoods(res.data);
    } catch (error) {
      console.error(error);
    }
  }, [token]);

  async function handleSearch(val) {
    setSearch(val);
    if (!val.trim()) return loadFoods();
    try {
      const res = await axios.get(API + "/foods/foods/" + val, { headers: { Authorization: "Bearer " + token } });
      setFoods(res.data);
    } catch (error) {
      console.error(error);
      setFoods([]);
    }
  }

  async function trackFood(foodId) {
    try {
      const res = await axios.post(
        API + "/track/addfoodTrack",
        { userId, foodId, quantity: Number(qty[foodId] || 1) },
        { headers: { Authorization: "Bearer " + token } }
      );
      alert(res.data.message);
    } catch (error) {
      console.error(error);
      alert("Failed to track");
    }
  }

  useEffect(() => {
    loadFoods();
  }, [loadFoods]);

  return (
    <main className="page-container">
      <div className="toolbar">
        <div>
          <h2>Explore & Track Foods</h2>
          <p style={{ color: "#64786b", fontSize: "14px" }}>Search dishes and log daily intake</p>
        </div>
        <input className="search-input" placeholder="Search food (Dosa, Idli, Chicken)..." value={search} onChange={(e) => handleSearch(e.target.value)} />
      </div>
      <div className="cards-grid">
        {foods.map((f) => (
          <div className="food-card" key={f._id}>
            <img src={f.image} alt={f.name} onError={(e) => { e.target.src = "https://unsplash.com"; }} />
            <div className="food-body">
              <div className="tag-row">
                <span className="tag">{f.category}</span>
                <span className={f.foodType === "Non-Vegetarian" ? "tag nonveg" : "tag"}>{f.foodType}</span>
              </div>
              <h3>{f.name}</h3>
              <small style={{ color: "#64786b" }}>Serving: {f.servingSize} {f.servingUnit}</small>
              <div className="macro-pills">
                <div><small>Cal</small><strong>{f.calories}</strong></div>
                <div><small>Pro</small><strong>{f.protein}g</strong></div>
                <div><small>Carb</small><strong>{f.carbs}g</strong></div>
                <div><small>Fat</small><strong>{f.fats}g</strong></div>
              </div>
              <div className="track-row">
                <input type="number" min="1" className="qty-input" value={qty[f._id] || 1} onChange={(e) => setQty({ ...qty, [f._id]: e.target.value })} />
                <button className="track-btn" onClick={() => trackFood(f._id)}>+ Add to Track</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

function MyTrack() {
  const [tracks, setTracks] = useState([]);
  const [date, setDate] = useState("");
  const token = localStorage.getItem("Token");
  const userId = localStorage.getItem("userId");

  const loadTrack = useCallback(async () => {
    try {
      const res = await axios.get(API + "/track/mytrack/" + userId, { headers: { Authorization: "Bearer " + token } });
      setTracks(res.data);
    } catch (error) {
      console.error(error);
    }
  }, [token, userId]);

  async function filterDate(val) {
    setDate(val);
    if (!val) return loadTrack();
    try {
      const res = await axios.get(API + "/track/mytrack/" + userId + "/" + val, { headers: { Authorization: "Bearer " + token } });
      setTracks(res.data);
    } catch (error) {
      console.error(error);
      setTracks([]);
    }
  }

  useEffect(() => {
    if (userId) loadTrack();
  }, [userId, loadTrack]);

  const cal = tracks.reduce((s, i) => s + ((i.foodId?.calories || 0) * i.quantity), 0);
  const pro = tracks.reduce((s, i) => s + ((i.foodId?.protein || 0) * i.quantity), 0);
  const carb = tracks.reduce((s, i) => s + ((i.foodId?.carbs || 0) * i.quantity), 0);
  const fat = tracks.reduce((s, i) => s + ((i.foodId?.fats || 0) * i.quantity), 0);

  return (
    <main className="page-container">
      <div className="toolbar">
        <div><h2>My Nutrition Track</h2></div>
        <div style={{ display: "flex", gap: "10px" }}>
          <input type="date" className="search-input" style={{ width: "200px" }} value={date} onChange={(e) => filterDate(e.target.value)} />
          {date && <button className="logout-btn" onClick={() => filterDate("")}>Reset</button>}
        </div>
      </div>
      <div className="stats-grid">
        <div className="stat-box"><span>CALORIES</span><h3>{cal} kcal</h3></div>
        <div className="stat-box"><span>PROTEIN</span><h3>{pro} g</h3></div>
        <div className="stat-box"><span>CARBS</span><h3>{carb} g</h3></div>
        <div className="stat-box"><span>FATS</span><h3>{fat} g</h3></div>
      </div>
      <table className="data-table">
        <thead><tr><th>Date</th><th>Food</th><th>Qty</th><th>Calories</th><th>Protein</th><th>Carbs</th></tr></thead>
        <tbody>
          {tracks.length === 0 ? <tr><td colSpan="6" style={{ textAlign: "center" }}>No meals tracked.</td></tr> : tracks.map((t) => (
            <tr key={t._id}>
              <td>{t.date}</td>
              <td><strong>{t.foodId?.name}</strong></td>
              <td>{t.quantity}</td>
              <td>{(t.foodId?.calories || 0) * t.quantity} kcal</td>
              <td>{(t.foodId?.protein || 0) * t.quantity} g</td>
              <td>{(t.foodId?.carbs || 0) * t.quantity} g</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}

function AddDish() {
  const navigate = useNavigate();
  const token = localStorage.getItem("Token");
  const [dish, setDish] = useState({
    name: "", category: "Breakfast", image: "https://unsplash.com",
    servingSize: 200, servingUnit: "grams", calories: 250, protein: 8, carbs: 40, fats: 6,
    fiber: 3, sugar: 2, saturatedFat: 1, cholesterol: 0, sodium: 400, potassium: 250,
    vitaminC: 5, calcium: 40, iron: 1.5, foodType: "Vegetarian"
  });

  function handleChange(e) {
    setDish({ ...dish, [e.target.name]: e.target.type === "number" ? Number(e.target.value) : e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await axios.post(API + "/foods/addnewFood", dish, { headers: { Authorization: "Bearer " + token } });
      alert(res.data.message);
      navigate("/foods");
    } catch (error) {
      console.error(error);
      alert("Admin Only");
    }
  }

  return (
    <main className="auth-wrapper">
      <div className="auth-card" style={{ maxWidth: "560px" }}>
        <div className="auth-header"><h2>Add New Dish (Admin)</h2></div>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group"><label>Name</label><input name="name" required onChange={handleChange} /></div>
            <div className="form-group"><label>Category</label><input name="category" value={dish.category} onChange={handleChange} /></div>
          </div>
          <div className="form-grid">
            <div className="form-group"><label>Type</label><select name="foodType" value={dish.foodType} onChange={handleChange}><option value="Vegetarian">Vegetarian</option><option value="Non-Vegetarian">Non-Vegetarian</option></select></div>
            <div className="form-group"><label>Image URL</label><input name="image" value={dish.image} onChange={handleChange} /></div>
          </div>
          <div className="form-grid">
            <div className="form-group"><label>Calories</label><input type="number" name="calories" value={dish.calories} onChange={handleChange} /></div>
            <div className="form-group"><label>Protein</label><input type="number" name="protein" value={dish.protein} onChange={handleChange} /></div>
            <div className="form-group"><label>Carbs</label><input type="number" name="carbs" value={dish.carbs} onChange={handleChange} /></div>
            <div className="form-group"><label>Fats</label><input type="number" name="fats" value={dish.fats} onChange={handleChange} /></div>
          </div>
          <button type="submit" className="primary-btn">Save Dish</button>
        </form>
      </div>
    </main>
  );
}

function Users() {
  const [users, setUsers] = useState([]);
  const token = localStorage.getItem("Token");
  useEffect(() => {
    axios.get(API + "/users", { headers: { Authorization: "Bearer " + token } })
      .then((r) => setUsers(r.data))
      .catch((error) => console.error(error));
  }, [token]);
  return (
    <main className="page-container">
      <div className="toolbar"><h2>Registered Users (Admin)</h2></div>
      <table className="data-table">
        <thead><tr><th>Name</th><th>Email</th><th>Age</th><th>Height/Weight</th><th>Role</th></tr></thead>
        <tbody>
          {users.map((u) => (
            <tr key={u._id}><td><strong>{u.name}</strong></td><td>{u.email}</td><td>{u.Age}</td><td>{u.height}cm / {u.weight}kg</td><td><span className="tag">{u.role}</span></td></tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}

export { Foods, MyTrack, AddDish, Users };
