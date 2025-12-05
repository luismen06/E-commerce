import { useState } from "react";
import { ButtonBuy } from "../ButtonBuy";
import type { ProductoEnCarrito} from '../../interfaces/interfaces.shop';
import { productos } from "../../api/date";

interface Props{
    setCarrito: (producto:ProductoEnCarrito)=>void
}


export const ProductShopThree = ({setCarrito}:Props) =>{

    const [valor, setValor] = useState('');
    
    
    //funcion para actualizar el valor de estado "valor"
    const selector = (e:React.ChangeEvent<HTMLSelectElement>) =>{
        setValor(e.target.value)
        console.log(e.target.value)
    }  
  
    //función agregar productos al carrito 
    const agregarProducto = (producto:ProductoEnCarrito) =>{
        if(producto.color?.trim().length == 0 || producto.color == null) return;
        setCarrito(producto);
    }
    return (
        <>
          <div>
            {productos.map((product)=>{
                //si producto tiene talla retornar este diseño
                if(product.colores){
                    return <div className="bg-white border rounded-2xl border-transparent shadow-sm shadow-gray-700 my-5 p-3 ">
                            <div className="flex w-full justify-center "><img src={product.img} alt="" className="w-[50px] h-[50px]"/></div>
                             <h4 className="font-bold">{product.name}</h4>
                             <p className="font-extrabold text-purple-400 text-2xl">${product.price}</p>
                             <p>{`Stock: ${product.stock} Unidades`}</p>

                             <div className="flex flex-col">
                                 <span className="font-bold">Colores:</span>
                                 <select name="colores" id="colores"className="border border-gray-700 rounded-sm p-1" value={valor} onChange={selector}>
                                    <option value="seleccionar opcion" disabled selected >...seleccionar opcion</option>
                                    {product.colores.map((option)=>{
                                        return <option value={option.color}>{option.color}:{option.dispo}</option>
                                    })}
                                 </select>
                             </div>
                             <ButtonBuy producto={product} addProduct={agregarProducto} valor={valor} />
                           </div>
                }
                
            })}
          </div>
        </>
    )
}