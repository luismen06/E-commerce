import { useState } from "react";
import { ButtonBuy } from "../ButtonBuy";
import type { ProductoEnCarrito} from '../../interfaces/interfaces.shop';
import { productos } from "../../api/date";

interface Props{
    setCarrito: (producto:ProductoEnCarrito)=>void
}



export const ProductShopTwo = ({setCarrito}:Props) =>{

    const [valor, setValor] = useState('');
    
    //funcion para actualizar el valor de estado "valor"
    const selector = (e:React.ChangeEvent<HTMLSelectElement>) =>{
        setValor(e.target.value)
        console.log(e.target.value)
    }  
    
    //función agregar productos al carrito 
    const agregarProducto = (producto:ProductoEnCarrito) =>{
        if(producto.talla?.trim().length == 0 || producto.talla == null) return ;
        setCarrito(producto)
    }
    return (
        <>
          <div>
            {productos.map((product)=>{
                //si producto tiene talla retornar este diseño con talla
                if(product.tallas){
                    return <div className="bg-white border rounded-2xl border-transparent shadow-gray-700 shadow-sm my-5 p-3 ">
                             
                             <div className="flex w-full justify-center "><img src={product.img} alt="" className="w-[50px] h-[50px]"/></div>

                             <h4 className="font-bold">{product.name}</h4>
                             <p className="font-extrabold text-purple-400 text-2xl">${product.price}</p>
                             <p>{`Stock: ${product.stock} Unidades`}</p>

                             <div className="flex flex-col">
                                 <span className="font-bold">Tallas:</span>
                                 <select name="tallas" id="tallas" className="border border-gray-700 rounded-sm p-1" value={valor} onChange={selector}>
                                    <option value="seleccionar opcion" disabled selected >...seleccionar opcion</option>
                                    {product.tallas.map((option)=>{
                                        return <option value={option.talla}>{option.talla}:{option.dispo}</option>
                                    })}
                                 </select>
                             </div>
                             <ButtonBuy producto={product} addProduct={agregarProducto} valor={valor} />
                           </div>
                //si producto tiene colores retornar este diseño
                }})}
          </div>
        </>
    )
}