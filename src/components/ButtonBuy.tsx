import type{ Producto, ProductoEnCarrito } from "../interfaces/interfaces.shop"

interface Props{
    producto: Producto,
    addProduct: (producto: Producto)=>void,
    valor?: string,
    
}


export const ButtonBuy = ({producto, addProduct, valor}: Props) =>{

   //función para crear el nuevo objeto con la estructura necesario para ir en el carrito de compras
   const tallaOrColor = (): ProductoEnCarrito =>{
    if(producto.tallas){
        return {
            name: producto.name,
            price: producto.price,
            talla: valor,
            cantidad: 1,
            img: producto.img,
            stock: producto.stock,
            total: producto.price * 1
        }
    }else if(producto.colores){
        return{
            name: producto.name,
            price: producto.price,
            color: valor,
            cantidad: 1,
            img: producto.img,
            stock: producto.stock,
            total: producto.price * 1
    }
        }
    
    return{
        name: producto.name,
        price: producto.price,
        cantidad: 1,
        img: producto.img,
        stock: producto.stock,
        total: producto.price * 1
    }
   }
   
   const agregarProducto = () =>{
    
    addProduct(tallaOrColor());
   }

    
    return (
        <button className="bg-gradient-to-r from-pink-600 via-purple-700 to-purple-700 hover:bg-gradient-to-r hover:from-pink-400 hover:via-purple-500 hover:to-purple-500 w-full border rounded-sm mt-2 py-1 font-semibold text-white hover cursor-pointer" onClick={agregarProducto}>+ Agregar al Carrito</button>
    )
}