import ReactMarkdown from 'react-markdown'

export default function GroqRecipe(props) {
    return (
        <section className="suggested-recipe-container" aria-live="polite">
            <ReactMarkdown children={props.recipe} />
        </section>
    )
}