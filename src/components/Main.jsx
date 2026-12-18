import React from "react"
import GroqRecipe from "./GroqRecipe";
import IngredientsList from "./IngredientsList";
import Notice from "./Notice";
import { getRecipeFromGroq } from "../ai";
// Did: 
// formatted ingredients text
// delete doubled ingredients
// если ингридиент ранее добавлен, уведомлять пользователя
// загрузка на время ожидания рецепта
// кнопка а-ля новый рецепт, которая стирает ингридиенты и рецепт (?)
// крестик напротив каждого ингридиента, чтобы убирать их по отдельности

export default function Main() {
    const [ingredients, setIngredients] = React.useState([]);
    const [recipe, setRecipe] = React.useState("")
    const [alreadyAddedNotice, setAlreadyAddedNotice] = React.useState("")
    const [isLoading, setIsLoading] = React.useState(false)

    function addIngredient(userIngredient) {
        const newIngredient = userIngredient.get("ingredient")
        const formattedIngredient = newIngredient[0].toUpperCase() + newIngredient.slice(1).toLowerCase()
        if (!ingredients.includes(formattedIngredient)) {
            setIngredients(prevIngredients => [...prevIngredients, formattedIngredient])
        } else {
            setAlreadyAddedNotice(`You've already added ${formattedIngredient}.`)
        }
    }

    async function getRecipeMarkdown() {
        setIsLoading(true)
        if (recipe) setRecipe("")
        try {
        const recipeMarkdown = await getRecipeFromGroq(ingredients)
        setRecipe(recipeMarkdown)
        } finally {
            setIsLoading(false)
        }
    }

    function clearAlreadyAddedNotice() {
        setAlreadyAddedNotice("")
    }

    function clearIngredients() {
        setIngredients([])
        setRecipe("")
        clearAlreadyAddedNotice()
    }

    function removeIngredient(ingredientToRemove) {
        setIngredients(prevIngredients => 
            prevIngredients.filter(ingredient => ingredient !== ingredientToRemove)
        )
        setRecipe("")
    }

    return (
        <>
        <form className="ingredient-form" action={addIngredient}>
            <div className="input-container">
                { alreadyAddedNotice ? <Notice text={alreadyAddedNotice} /> : null}
                <input 
                    className="ingredient-form-text-input" 
                    type="text" 
                    aria-label="Add ingredient"
                    placeholder="e.g., eggs"
                    name="ingredient"
                    onChange={clearAlreadyAddedNotice}
                    required
                />
            </div>
            <button className="ingredient-form-button" type="submit">Add ingredient</button>
        </form>
        { 
            ingredients.length ? 
            <IngredientsList 
                ingredients={ingredients} 
                getRecipeMarkdown={getRecipeMarkdown} 
                isLoading={isLoading} 
                clearIngredients={clearIngredients}
                removeIngredient={removeIngredient}
                hasRecipe={Boolean(recipe)}
            /> : 
            null 
        }
        { recipe ? <GroqRecipe recipe={recipe} isLoading={isLoading} /> : null }
        </>
    )
}
