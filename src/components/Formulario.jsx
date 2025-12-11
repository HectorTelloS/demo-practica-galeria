import React, { useState } from 'react'

export const Formulario = () => {

    const [categorias, setCategorias] = useState('')

    const handleSubmit = () => {
        setCategorias()

    }
    return (
        <form onSubmit={handleSubmit}>
            <input type="text" />
            <input type="submit" />
        </form>
    )
}
