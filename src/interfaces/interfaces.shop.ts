export interface Producto{
    name: string,
    price: number,
    colores?: Colores[],
    tallas?: Tallas[], 
    stock: number,
    img:string
}

export interface Tallas {
    talla: string,
    dispo: number
}

export interface Colores {
    color: string,
    dispo: number
}

export interface ProductoEnCarrito{
    name: string,
    price: number,
    talla?:string,
    color?: string,
    cantidad: number,
    img: string,
    stock: number,
    total: number
}