import React, { useEffect, useState } from 'react';
import { FaGraduationCap, FaCheck, FaLightbulb } from 'react-icons/fa';
import { ProductShopOne } from './components/ProductsShop/ProductShopOne';
import type {Producto, ProductoEnCarrito} from '../interfaces/interfaces.shop'
import { ShoppiCart } from './components/ShoppiCart';
import { ProductShopTwo } from './components/ProductsShop/ProductShopTwo';
import { ProductShopThree } from './components/ProductsShop/ProductShoThree';






function App() {

  const [carrito, SetCarrito] = useState<ProductoEnCarrito[]>([]);
  const [showCarrito, setShowCarrito] = useState(false);

  const manejarVistaCarrito = () =>{

   if(!showCarrito){
    setShowCarrito(true);
    return;
  }
   setShowCarrito(false)

  }

  const agregarProducto = (producto: ProductoEnCarrito) => {
    
    // 1. Buscamos si ya existe EXACTAMENTE ese producto
    // Comparamos Nombre Y Talla Y Color simultáneamente.
    const existe = carrito.some(articulo => 
        articulo.name === producto.name &&
        articulo.talla === producto.talla &&
        articulo.color === producto.color
    );

    if (existe) {
        // 2. Si existe, recorremos para sumar +1 solo al correcto
        const carritoNew = carrito.map((articulo) => {
            if (articulo.name === producto.name &&
                articulo.talla === producto.talla &&
                articulo.color === producto.color) {
                return { ...articulo, cantidad: articulo.cantidad + 1, total: ((articulo.cantidad + 1)*articulo.price)  }
            }
            return articulo;
        });

        SetCarrito(carritoNew);
        return;
    }

    // 3. Si no existe, lo agregamos nuevo
    SetCarrito([...carrito, producto]);
  }

  const borrarProducto = (producto: ProductoEnCarrito) => {
    // Filtramos y eliminamos el producto que coincida
    const carritoFiltrado = carrito.filter(articulo => 
        !(articulo.name === producto.name &&
          articulo.talla === producto.talla &&
          articulo.color === producto.color)
    );
    
    SetCarrito(carritoFiltrado);
}

const aumentarCantidad = (producto: ProductoEnCarrito) => {
    
    // 1. Buscamos si ya existe EXACTAMENTE ese producto
    // Comparamos Nombre Y Talla Y Color simultáneamente.
    const existe = carrito.some(articulo => 
        articulo.name === producto.name &&
        articulo.talla === producto.talla &&
        articulo.color === producto.color
    );

    if (existe) {
        // 2. Si existe, recorremos para sumar +1 solo al correcto
        const carritoNew = carrito.map((articulo) => {
            if (articulo.name === producto.name &&
                articulo.talla === producto.talla &&
                articulo.color === producto.color) {
                return { ...articulo, cantidad: articulo.cantidad + 1, total: ((articulo.cantidad + 1)*articulo.price)  }
            }
            return articulo;
        });

        SetCarrito(carritoNew);
        return;
    }

   return;
  }

  const restarCantidad = (producto: ProductoEnCarrito) => {
    
    // 1. Buscamos si ya existe EXACTAMENTE ese producto
    // Comparamos Nombre Y Talla Y Color simultáneamente.
    const existe = carrito.some(articulo => 
        articulo.name === producto.name &&
        articulo.talla === producto.talla &&
        articulo.color === producto.color
    );

    if (existe) {
        // 2. Si existe, recorremos para sumar +1 solo al correcto
        const carritoNew = carrito.map((articulo) => {
            if (articulo.name === producto.name &&
                articulo.talla === producto.talla &&
                articulo.color === producto.color) {
                return { ...articulo, cantidad: articulo.cantidad - 1, total: ((articulo.cantidad - 1)*articulo.price)  }
            }
            return articulo;
        });

        SetCarrito(carritoNew);
        return;
    }

   return;
  }

  useEffect(()=>{
    carrito.forEach((producto)=>{
      if(producto.cantidad == 0){
        borrarProducto(producto);
      }
    })
    
  }, [carrito])

  

  return (
    <div className="p-4 bg-gradient-to-r from-white via-pink-50 to-pink-50 h-dvh" >
      <div className={`flex justify-between content-center mb-5`}>
        <h1 className='text-5xl font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-400 bg-clip-text text-transparent'>Tech Store</h1>
        <button className='font-semibold text-white bg-gradient-to-r from-purple-600 via-pink-400 to-pink-600 px-12 py-2 border-transparent rounded-lg cursor-pointer' onClick={manejarVistaCarrito}>Carrito</button>
      </div>
      
      <ShoppiCart carritoProductos={carrito} deletes={borrarProducto} aumentar={aumentarCantidad} disminuir={restarCantidad} show={showCarrito}/>
      <div className={showCarrito ? 'hidden':'block'}>
        
        <p className='mt-2 text-gray-700'>Proyecto de practica con useReducer</p>
        <h4 className='text-2xl font-bold mt-7'>Productos Disponibles</h4>
         <ProductShopOne setCarrito={agregarProducto} />
         <ProductShopTwo setCarrito={agregarProducto} />
         <ProductShopThree setCarrito={agregarProducto}/>
        <div className='border border-solid rounded-xl px-5 my-5'>
        
          <div className="flex items-center space-x-2">
            <FaGraduationCap className="text-blue-600 text-2xl" />
            <h4 className='font-bold text-gray-700'>Componentes avanzados de reducer</h4>
          </div>
        
          <h4 className='font-bold text-gray-700'>Estado:</h4>
          <ul className='px-3 text-gray-700 text-sm'>
            <li className='flex'><FaCheck className="text-gray-700 text-sm mr-2 mt-1" />Carrito con variantes de productos</li>
            <li className='flex'><FaCheck className="text-gray-700 text-sm mr-2 mt-1" />Sistema de cupones con validaciones</li>
            <li className='flex'><FaCheck className="text-gray-700 text-sm mr-2 mt-1" />Multiples zonas de envio</li>
            <li className='flex'><FaCheck className="text-gray-700 text-sm mr-2 mt-1" />Historial de ordenes</li>
          </ul>
          <h4 className='font-bold text-gray-700 '>Logica:</h4>
          <ul className='px-3 text-gray-700 text-sm'>
            <li className='flex'><FaCheck className="text-gray-700 text-sm mr-2 mt-1" />Calculos complejos (descuentos, envio)</li>
            <li className='flex'><FaCheck className="text-gray-700 text-sm mr-2 mt-1" />Validación de stock en tiempo real</li>
            <li className='flex'><FaCheck className="text-gray-700 text-sm mr-2 mt-1" />Gestión de errores por tipo</li>
            <li className='flex'><FaCheck className="text-gray-700 text-sm mr-2 mt-1" />Persistencia con localstorage</li>
          </ul>
        </div>
        <div className='border border-solid rounded-xl px-4 text-sm '>
          <div className='flex'>
            <FaLightbulb className="text-yellow-500 text-xl animate-pulse mr-2" />
            <h4 className='text-base font-semibold text-blue-700'>Cupones de prueba:</h4>
          </div>
          <div className='flex justify-between my-3'>
            <div>
              <h4 className='font-semibold'>REACT20</h4>
              <p className='text-gray-700'>20% descuento (min $50)</p>
            </div>
            <div >
              <h4 className='font-semibold'>TECH50</h4>
              <p className='text-gray-700'>$50 en tech (min $100)</p>
            </div>
            <div>
              <h4 className='font-semibold'>FREESHIP</h4>
              <p className='text-gray-700'>Envío gratis (min $75)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
      
  )
}


export default App;
