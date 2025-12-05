import { ButtonBuy } from "../ButtonBuy";
import type { ProductoEnCarrito} from '../../interfaces/interfaces.shop';
import { productos } from "../../api/date";


interface Props{
    setCarrito: (producto:ProductoEnCarrito)=>void,
   
}

export const ProductShopOne = ({setCarrito}:Props) =>{

    
    
    
    //función agregar productos al carrito 
    const agregarProducto = (producto:ProductoEnCarrito) =>{
        setCarrito(producto)
    }
    return (
        <>
          <div>
            {productos.map((product)=>{
                if(!product.tallas && !product.colores){
                //si producto no tiene talla ni colores, retornar este diseño
                return <div className="bg-white border rounded-2xl border-transparent shadow-sm shadow-gray-500 my-5 p-3 ">
                         <div className="flex w-full justify-center "><img src={product.img} alt="" className="w-[50px] h-[50px]"/></div>
                         <h4 className="font-bold">{product.name}</h4>
                         <p className="font-extrabold text-purple-400 text-2xl">${product.price}</p>
                         <p>{`Stock: ${product.stock} Unidades`}</p>
                         <ButtonBuy producto={product} addProduct={agregarProducto} />
                       </div>
                }
            })}
          </div>
        </>
    )
}