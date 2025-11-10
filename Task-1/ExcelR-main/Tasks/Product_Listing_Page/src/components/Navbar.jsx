import React from 'react'

function Navbar({ setSelectedCategory, categories, cart}) {



    return (
        <nav class="navbar navbar-expand-lg bg-body-tertiary">
            <button onClick={() => setSelectedCategory("all")}>All</button>
            {categories.map((cat) => (
                <button key={cat} onClick={() => setSelectedCategory(cat)}>
                    {cat}
                </button>
            ))}

            <div>
                🛒 Cart: {cart.length} items
            </div>

        </nav>
    )
}

export default Navbar