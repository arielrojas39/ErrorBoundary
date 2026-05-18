import { useState, useEffect } from "react";

export const PromiseError = () => {
    // const [ data, setData ] = useState<string | null>(null);
    const [ error, setError ] = useState<Error | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try{
                throw new Error('¡La promesao hizo puff daddy!');
            }catch(error){
                if(error instanceof Error){
                    setError(error);
                    console.log('Error capturado en la promesa: ', error);
                }
            }
        };
        fetchData();
    }, []);

    if(error){
        return (
            <div className="error">
                Algo salio mal: {error.message}
            </div>
        );
    }

    return (
        <div>
            Todo salio bien!
        </div>
    );
}