import React from 'react'
import { Card } from './Card'

export const GridGalery = ({ categoria }) => {


    /* consulta => fetch */
    const consulta = {
        total: 3,
        photos: [
            {
                titulo: 'foto 1'
            },
            {
                titulo: 'foto 2'
            },
            {
                titulo: 'foto 3'
            }
        ]

    }



    return (
        <>
            <h2>{categoria}</h2>
            {

                consulta.photos.map((imagen) =>
                    <Card titulo={imagen.titulo} />
                )
            }

            {/* < Paginacion /> */}
        </>

    )
}
