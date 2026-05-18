import { useEffect } from "react";

export function EffectExample(){
    useEffect(() => {
        console.log('Efecto ejecutado');
        throw new Error('¡Error lanzado en el efecto!')
    }, []);

    return (
        <div className="effect-example">
            <p>Ejemplo de efecto con error</p>
        </div>
    );
}