import type{ProductoEnCarrito} from '../interfaces/interfaces.shop'

interface Props{
    product: ProductoEnCarrito;
    deleteProduct: (producto:ProductoEnCarrito)=>void;
    addCantidad: (producto:ProductoEnCarrito)=>void;
    restCantidad: (producto:ProductoEnCarrito)=>void;
}

export const ItemShop = ({product, deleteProduct, addCantidad, restCantidad}:Props) =>{

  const borrarProducto = () =>{
    deleteProduct(product)
  }

  const aumentarCantidad = () =>{
    addCantidad(product)
  }

  const restarCantidad = () =>{
    restCantidad(product)
  }
    
    return (
        <div>
          <div className="flex items-center border-transparent shadow-gray-800 shadow-sm rounded-xl px-5 py-2 my-3 bg-gray-50">
            <img src={product.img} alt="" className="w-[70px] h-[70px] rounded-xl"/>
            <div className="flex content-between justify-between ml-2 w-full">
                
                <div className='text-gray-500'>
                  <p className="font-bold">{product.name}</p>
                  {product.talla ? <p>{product.talla}</p>:<p></p>}
                  {product.color ? <p>{product.color}</p>:<p></p>}
                  <p className='text-purple-600 font-bold'>${product.price}</p>
                </div>
                
                <div className='flex justify-center items-center gap-2 '> 
                  <button onClick={aumentarCantidad} className='font-bold border-transparent rounded-sm shadow-gray-400 shadow-sm p-1 flex justify-center items-center'>+</button>
                  <p>{product.cantidad}</p>
                  <button onClick={restarCantidad} className='font-bold border-transparent rounded-sm shadow-gray-400 shadow-sm p-1 flex justify-center items-center leading-none'>-</button>
                  <button onClick={borrarProducto} type='button'>BORRAR</button>
                </div>

            </div>
          </div>
        </div>
    )
}