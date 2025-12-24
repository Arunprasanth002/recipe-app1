import './style.scss'
export const Selecting = ({recipes}) => {
  return (
    <div className="main">
        <h3>Check out these recipes</h3>
        <form>
            <select>
                <option>ALL</option>
                <option>Hard</option>
                <option>Medium</option>
                <option>Easy</option>
                <option>Veg</option>
                <option>Non Veg</option>
            </select>
        
        </form>
        
    </div>
  )
}
