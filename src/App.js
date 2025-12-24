import React, { useEffect, useState } from "react";
import { fetchRecipes, fetchRecipesById } from "./utils/Api";
import Loader from "./components/loader/Loader";
import Header from "./components/header/Header";
import Search from "./components/search/Search";
import Circus from "./components/circus/Circus";
import { Useste } from "./components/circus/Useste";
import { Selecting } from "./components/selecting/Selecting";
import Summa from "./components/summa/Summa";
const App = () => {

  const [recipes, setRecipes] = useState([]);

  const [loading, setLoading] = useState(true)



useEffect(() => {
  
  const fetchRecipesData = async () => {

    try {
      const data = await fetchRecipes()
      setRecipes(data)
      setLoading(false)
      
    } catch (error) {
        setLoading(false)
    }

    // const data = await fetchRecipes();
    // setRecipes(data)
  }
  fetchRecipesData()
},[])

  return <div>
   <Header title={"Recipe App"} />
   <Selecting recipes={recipes}/>
   <Circus/>
{/* 
   <Summa recipes={recipes}/> */}

      {/* <Useste/> */}

  </div>;
};

export default App;




