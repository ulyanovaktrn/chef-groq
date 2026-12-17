import chefIco from '../assets/chef-claude-ico.svg'


export default function Header() {
    return (
        <header className="header">
            <nav className="header-nav">
                <img className="header-icon" src={chefIco} alt="Chef icon" />
                <h1 className="header-title">Chef Groq</h1>
            </nav>
        </header>
    )
}