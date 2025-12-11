import React from 'react'
import { GridGalery } from './GridGalery'
import { Formulario } from './Formulario'

export const Galeria = () => {
    // const [categoria, setCategoria] = useState([])

    const categorias = ['naturaleza', 'tecnoligia', 'animales']

    return (
        <>

            {  /* FORMULARIO */}
            <Formulario />


            {
                categorias.map((categoria) => (
                    <GridGalery categoria={categoria} />
                ))
            }


        </>

    )
}
