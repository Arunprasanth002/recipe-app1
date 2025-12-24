import { useState,useEffect } from "react"
import { fetchRecipes} from "../../utils/Api"
import './style.scss'
import Loader from "../loader/Loader";
import { Link } from "react-router-dom";
const Circus = () => {

  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true)
useEffect(() => {
  const fetchRecipesData = async () => {
    try {
      const datas = await fetchRecipes()
      setRecipes(datas)
      setLoading(false)
    } catch (error) {
      console.log("Err")

    }
  }
  fetchRecipesData()
},[])

return (

  <div className="ori">
    {loading ? (
      <Loader name="React App is Loading" />
    ) :  (
      
      recipes.map((data,index) => (
        <Link to={`/recipe/${data.id}`} className="linktag" key={data.id}>
        <div className="card" >
          <section className="innercard">
            <h4 className="title">{data.title}</h4>

            <div className="subtitle">
              <p className="tag level">{data.level}</p>
              <p className="tag time">{data.time}</p>
              <p className="tag veg">
                {data.isVeg ? "Veg" : "Non-Veg"}
              </p>
            </div>

            <img
              className="imge"
              src={data.image}
              alt={data.title}
            />
          </section>
        </div>
        </Link>
      ))
      
    )}
  </div>
);

};

export default Circus;

