import { ItemShop } from "./ItemShop";
import type { ProductoEnCarrito} from '../interfaces/interfaces.shop'
import { useEffect, useState } from "react";
import { tipoEnvio } from "../api/date";
import type{Envio} from "../interfaces/interfaces.shop"

interface Props{
    carritoProductos: ProductoEnCarrito[];
    deletes: (product:ProductoEnCarrito)=>void;
    aumentar: (product:ProductoEnCarrito)=>void;
    disminuir: (product:ProductoEnCarrito)=>void;
    show: boolean;
}

export const ShoppiCart = ({carritoProductos, deletes, aumentar, disminuir, show}: Props) =>{

    const [envios, setEnvios] = useState<Envio[]>(tipoEnvio);
    const [costoEnvio, setCostoEnvio] = useState<number>(0);
    const [costoProductos, setCostoProductos] = useState<number>(0);
    const [totalCarrito, setTotalCarrito] = useState<number>(0) 


    const envioSeleccionado = (event: { target: { value: any; }; }) =>{
        const nameEnvio = event.target.value;

        const enviosNuevo = envios.map((env)=>{
                if(env.tipo == nameEnvio){
                    return {...env, select:true}
                }
                return {...env, select: false}
            });

        setEnvios(enviosNuevo)

    }

    const functionCostoProductos =()=>{
        const total = carritoProductos.reduce((acc, n)=> acc +n.total, 0 );
        setCostoProductos(total);
    }

    const functionCostoEnvio=()=>{
        envios.forEach((env)=>{
            if(env.select==true){
                setCostoEnvio(env.costo)
            }
        })
    }

    const functionTotalCarrito = () =>{
        const envio = costoEnvio ;
        const producto =costoProductos;
        setTotalCarrito(envio + producto);
    }

    

    const borrarProducto = (product:ProductoEnCarrito) =>{
        deletes(product);
    }

    const aumentarCantidad = (product: ProductoEnCarrito) =>{
        aumentar(product)
    }
    
    const restarCantidad = (product: ProductoEnCarrito) =>{
        disminuir(product)
    }

    useEffect(()=>{
        functionCostoEnvio()
    }, [envios])

    useEffect(()=>{
        functionCostoProductos()
    }, [carritoProductos])
    useEffect(()=>{
        functionTotalCarrito();
    })

    return (
        <>
        <div className={`border-transparent p-2 my-3 rounded-xl shadow-gray-400 shadow-sm ${show ? '':'hidden'}`}>
            <h2 className="font-bold text-3xl text-purple-600">Carrito de Compras</h2>

            {carritoProductos.map((producto)=>{
                return <ItemShop product={producto} deleteProduct={borrarProducto} addCantidad={aumentarCantidad} restCantidad={restarCantidad}/>
            })}
            
            <hr className="text-gray-300 my-3"/>

            <div>
            
            <h4 className="font-bold text-2xl mb-4">Metodo de Envio</h4>
            <form action="">
                {tipoEnvio.map((envio)=>{
                    return <><div className="flex my-2 border border-transparent rounded-xl p-2 shadow-gray-500 shadow-sm mb-2">
                        <input type="radio" name="tipo-envio" id={envio.tipo} value={envio.tipo} onChange={envioSeleccionado}/>
                               <label htmlFor={envio.tipo} className="ml-2 flex content-between justify-between w-full pr-11">
                                  <span className="mr-3 font-semibold block" >{envio.tipo}</span>
                                  <span className="font-bold block">${envio.costo}</span>
                               </label>
                    </div>
                           </>
                })}
            </form>
            <p className="font-bold">SubtotalTotal:</p>
            <span className="">{`${costoProductos}`}</span>
            <p className="font-bold">Envio: </p>
            <p className=" ">{`$${costoEnvio}`}</p>
            <div className="flex content-between justify-between w-full">
                <p className="font-bold text-3xl">Total:</p>
                <span className="font-bold text-purple-600 text-3xl">${totalCarrito}</span>
            </div>

        </div>
        </div>
        

        </>
        
    )
}