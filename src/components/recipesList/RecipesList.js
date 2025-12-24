import './recipeslist.scss'
import React, { useEffect, useState } from 'react'
import { fetchRecipesById,fetchRecipes } from '../../utils/Api';
import Loader from '../loader/Loader';
import { useParams } from 'react-router-dom';


export const RecipesList = () => {
    
    const [recipes,setRecipes] = useState();
    const [loading, setLoading] = useState(true);
    const {id} = useParams();
    useEffect (()=>{
        const fetchRecipesData = async ()=>{
            try {
                const data = await fetchRecipesById(id);
                setRecipes(data)
                console.log(data)
                setLoading(false)
                
            } catch (error) {
                setLoading(false)
                
            }
        };
        fetchRecipesData()
        
    },[id])
  return (
    <div>
       <h2>aa</h2>

    </div>

  )
}
