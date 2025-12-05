import type { Producto } from "../interfaces/interfaces.shop";


export const tipoEnvio = [
    {tipo: 'Local',
     costo: 5,
     select: false
    },
    {tipo: 'Aereo', 
     costo: 7,
     select: false
    },
    {
     tipo: 'Maritimo',
     costo: 12,
     select: false
    }
];

export const productos: Producto[] = [
    {name: 'Camiseta React', price: 29.99, tallas: [{talla:'S', dispo:5}, {talla:'M', dispo:5},{talla:'XL', dispo:5}], stock: 15, img:'https://rsv-ink-images.ink.rsvcloud.com/images/product_v2/main_image/a9e44529ddbf55a9ecddc79602bf30dc.webp'},
    {name: 'Pantalon React', price: 45.99, tallas: [{talla:'S', dispo:4}, {talla:'M', dispo:7},{talla:'XL', dispo:8}], stock: 19, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTH_n8bGtUpbr3v1FhmtEw31ZPBlikbnvazMw&s'},
    {name: 'Laptod Pro', price: 900, colores: [{color:'Rojo', dispo:5}, {color:'Azul', dispo:5},{color:'Verde', dispo:5}], stock: 15, img: 'https://p2-ofp.static.pub//fes/cms/2024/07/17/109vq5fdalv01w5jsu6vh35ncnk5jn890135.png'},
    {name: 'Laptod Apple', price: 1900, stock: 15, img: 'https://images.unsplash.com/photo-1651241680016-cc9e407e7dc3?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXBwbGUlMjBsYXB0b3B8ZW58MHx8MHx8fDA%3D'}
];