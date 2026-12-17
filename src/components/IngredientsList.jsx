export default function IngredientsList(props) {
    const ingredientsListItems = props.ingredients.map(ingredient =>
        <li key={ingredient}>{ingredient}</li>
    )

    return (
        <section className="ingredients-list-container">
            <h2 className="ingredients-list-title">Ingredients on hand:</h2>
            <ul className="ingredients-list" aria-live="polite">{ingredientsListItems}</ul>
            {
                props.ingredients.length > 3 && 
                <div className="get-recipe-container">
                    <div className="get-recipe-text">
                        <h3>Ready for a recipe?</h3>
                        <p>Generate a recipe from your list of ingredients.</p>
                    </div>
                    <button className="get-recipe-button" onClick={props.getRecipeMarkdown}>Get a recipe</button>
                </div>
            }
            {
                props.isLoading ?
                <span className="loader" aria-label="Getting the Recipe" /> :
                null
            }
        </section>
    )
}