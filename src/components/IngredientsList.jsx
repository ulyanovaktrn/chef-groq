export default function IngredientsList(props) {
    const ingredientsListItems = props.ingredients.map(ingredient =>
        <li key={ingredient}>
            {ingredient}
            <button className="remove-ingredient-button"
                type="button"
                onClick={() => props.removeIngredient(ingredient)}
                aria-label={`Remove ${ingredient}`}
            ></button>
        </li>
    )

    return (
        <section className="ingredients-list-container">
            <h2 className="ingredients-list-title">Ingredients on hand:</h2>
            <div className="ingredients-list">
            <ul aria-live="polite">{ingredientsListItems}</ul>
            <button 
                className="clear-ingredients-button" 
                onClick={ props.clearIngredients } 
                disabled={props.isLoading}
                ref={props.ref}
            >
                {props.hasRecipe ? "Start over" : "Clear ingredients"}
            </button>
            </div>
            {
                props.ingredients.length > 3 && 
                <div className="get-recipe-container">
                    <div className="get-recipe-text">
                        <h3>Ready for a recipe?</h3>
                        <p>Generate a recipe from your list of ingredients.</p>
                    </div>
                    <button 
                        className="get-recipe-button" 
                        onClick={props.getRecipeMarkdown}
                        disabled={props.isLoading}
                    >
                        {props.isLoading ? "Getting a recipe" : "Get a recipe"}
                    </button>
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