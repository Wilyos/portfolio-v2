export type Product = {
  id: number;
  ref: string;
  name: string;
  dimensions: {
    largo: number;
    ancho: number;
    alto: number;
  };
  capacity: string[];
  colors: string[];
  image: string;
  images?: {
    front?: string;
    open?: string;
    side?: string;
    scale?: string;
  };
  tag?: string;
};

export const products: Product[] = [
  {
    id: 1,
    ref: "Ref-001",
    name: "J1",
    dimensions: { largo: 12, ancho: 17.5, alto: 9.5 },
    capacity: ["Alitas", "Combos", "Almuerzos"],
    colors: ["1 Color", "Full color"],
    image: "/products/001/001-front.webp",
    images: {
      front: "/products/001/001-front.webp",
      open:  "/products/001/001-open.webp",
      side:  "/products/001/001-lat.webp",
      scale: "/products/001/001-sizes.webp",
    },
    
  },
  {
    id: 2,
    ref: "Ref-002",
    name: "Tortas",
    dimensions: { largo: 16, ancho: 24, alto: 8 },
    capacity: ["Tortas", "Alitas", "Entre Otros"],
    colors: ["1 Color", "Full color"],
    image: "/products/002/002-front.webp",
    images: {
      front: "/products/002/002-front.webp",
      open:  "/products/002/002-open.webp",
      side:  "/products/002/002-lat.webp",
      scale: "/products/002/002-size.webp",
    },
    tag: "Popular",
  },
  {
    id: 3,
    ref: "Ref-003",
    name: "Hamburguesa Sencilla",
    dimensions: { largo: 13, ancho: 12, alto: 8.5 },
    capacity: ["Hamburguesa Sencilla", "Arepa rellena", "Postres"],
    colors: ["1 Color", "Full color"],
    image: "/placeholders/box-m.jpg",
    images: {
      front: "/products/003/003-front.png",
      open:  "/products/003/003-open.png",
      side:  "/products/003/003-lat.png",
      scale: "/products/003/003-size.webp",
    },
    tag: "Muy vendido",
  },
  {
    id: 4,
    ref: "Ref-004",
    name: "Hamburguesa Especial",
    dimensions: { largo: 16, ancho: 19, alto: 8 },
    capacity: ["Hamburguesas", "combos", "Comidas rapidas"],
    colors: ["1 Color", "Full color"],
    image: "/placeholders/box-l.jpg",
    images: {
      front: "/products/004/004-front.webp",
      open:  "/products/004/004-open.webp",
      side:  "/products/004/004-lat.webp",
      scale: "/products/004/004-size.webp",
    },
    tag: "Popular",
  },
  {
    id: 5,
    ref: "Ref-005",
    name: "",
    dimensions: { largo: 13, ancho: 16, alto: 9 },
    capacity: ["Ropa deportiva", "Calzado especial", "Kits de regalo grandes"],
    colors: ["1 Color", "Full color"],
    image: "/placeholders/box-xl.jpg",
    images: {
      front: "/products/005/005-front.webp",
      open:  "/products/005/005-open.webp",
      side:  "/products/005/005-lat.webp",
      scale: "/products/005/005-size.webp",
    },
  },
  {
    id: 6,
    ref: "Ref-006",
    name: "Burguer Combo",
    dimensions: { largo: 13, ancho: 22, alto: 8.5 },
    capacity: ["Hamburguesas", "Comidas rapidas", "Almuerzos"],
    colors: ["1 Color", "Full color"],
    image: "/placeholders/bag-asas.jpg",
    images: {
      front: "/products/006/006-front.webp",
      open:  "/products/006/006-open.webp",
      side:  "/products/006/006-lat.webp",
      scale: "/products/006/006-size.webp",
    },
    tag: "Nuevo",
  },
  {
    id: 7,
    ref: "Ref-007",
    name: "",
    dimensions: { largo: 13, ancho: 16, alto: 9 },
    capacity: ["Cuadros", "Láminas", "Documentos enrollados"],
    colors: ["1 Color", "Full color"],
    image: "/placeholders/bag-plana.jpg",
    images: {
      front: "/products/007/007-front.webp",
      open:  "/products/007/007-open.webp",
      side:  "/products/007/007-lat.webp",
      scale: "/products/007/007-size.webp",
    },
  },
  {
    id: 8,
    ref: "Ref-008",
    name: "Plato",
    dimensions: { largo: 9, ancho: 14, alto: 4 },
    capacity: ["Archivos de oficina", "Mudanzas", "Almacenamiento"],
    colors: ["1 Color", "Full color"],
    image: "/placeholders/box-archivo.jpg",
    images: {
      front: "/products/008/008-front.webp",
      open:  "/products/008/008-open.webp",
      side:  "/products/008/008-lat.webp",
      scale: "/products/008/008-size.webp",
    },
    tag: "Nuevo",
  },
  {
    id: 10,
    ref: "Ref-010",
    name: "cafe",
    dimensions: { largo: 8, ancho: 12, alto: 12 },
    capacity: ["Cafe", "Te", "joyeria"],
    colors: ["1 Color", "Full color"],
    image: "/placeholders/box-pillow.jpg",
    images: {
      front: "/products/010/010-front.webp",
      open:  "/products/010/010-open.webp",
      side:  "/products/010/010-lat.webp",
      scale: "/products/010/010-size.webp",
    },
    tag: "Especial",

  },
  {
    id: 11,
    ref: "Ref-011",
    name: "Arepas",
    dimensions: { largo: 5, ancho: 11, alto: 8.5 },
    capacity: ["Posters", "Planos", "Calendarios enrollados"],
    colors: ["1 Color", "Full color"],
    image: "/placeholders/tube.jpg",
    images: {
      front: "/products/011/011-front.webp",
      open:  "/products/011/011-open.webp",
      side:  "/products/011/011-lat.webp",
      scale: "/products/011/011-size.webp",
    },
  },
  {
    id: 12,
    ref: "Ref-012",
    name: "Chocolate",
    dimensions: { largo: 2, ancho: 9, alto: 12 },
    capacity: ["Chocolate", "Cacao", "Dulces", "Bombones artesanales"],
    colors: ["1 Color", "Full color"],
    image: "/placeholders/box-hex.jpg",
    images: {
      front: "/products/012/012-front.webp",
      open:  "/products/012/012-open.webp",
      side:  "/products/012/012-lat.webp",
      scale: "/products/012/012-size.webp",
    },
    tag: "Premium",
   
  },
  {
    id: 13,
    ref: "Ref-013",
    name: "",
    dimensions: { largo: 14.5, ancho: 18, alto: 7 },
    capacity: ["picadas", "alitas", "combos", "comidas rapidas"],
    colors: ["1 Color", "Full color"],
    image: "/placeholders/box-hex.jpg",
    images: {
      front: "/products/013/013-front.webp",
      open:  "/products/013/013-open.webp",
      side:  "/products/013/013-lat.webp",
      scale: "/products/013/013-size.webp",
    },
    
  },
  {
    id: 14,
    ref: "Ref-014",
    name: "",
    dimensions: { largo: 15.5, ancho: 18.5, alto: 7.5 },
    capacity: ["Flores secas", "Set de velas", "Bombones artesanales"],
    colors: ["1 Color", "Full color"],
    image: "/placeholders/box-hex.jpg",
    images: {
      front: "/products/014/014-front.webp",
      open:  "/products/014/014-open.webp",
      side:  "/products/014/014-lat.webp",
      scale: "/products/014/014-size.webp",
    },
    tag: "Exclusivo",
  },
  {
    id: 15,
    ref: "Ref-015",
    name: "Burger Big",
    dimensions: { largo: 14, ancho: 14, alto: 9 },
    capacity: ["Hamburguesa Especial", "Postres", "Fritos"],
    colors: ["1 Color", "Full color"],
    image: "/placeholders/box-hex.jpg",
    images: {
      front: "/products/015/015-front.webp",
      open:  "/products/015/015-open.webp",
      side:  "/products/015/015-lat.webp",
      scale: "/products/015/015-size.webp",
    },
    
  },
  {
    id: 16,
    ref: "Ref-016",
    name: "Bandeja Duo",
    dimensions: { largo: 14, ancho: 16, alto: 7 },
    capacity: ["Almuerzos", "Picadas", "Comidas rápidas"],
    colors: ["1 Color", "Full color"],
    image: "/placeholders/box-hex.jpg",
    images: {
      front: "/products/016/016-front.webp",
      open:  "/products/016/016-open.webp",
      side:  "/products/016/016-lat.webp",
      scale: "/products/016/016-size.webp",
    },
    tag: "Nuevo",
  
  },
  {
    id: 17,
    ref: "Ref-017",
    name: "Wok",
    dimensions: { largo: 12.5, ancho: 18, alto: 10 },
    capacity: ["Arroz", "Ensaladas", "Fritos"],
    colors: ["1 Color", "Full color"],
    image: "/placeholders/box-hex.jpg",
    images: {
      front: "/products/017/017-front.webp",
      open:  "/products/017/017-open.webp",
      side:  "/products/017/017-lat.webp",
      scale: "/products/017/017-size.webp",
    },
  },
  {
    id: 18,
    ref: "Ref-018",
    name: "Multifuncional",
    dimensions: { largo: 15.5, ancho: 19, alto: 7 },
    capacity: ["Combos", "Comidas rapidas", "Fritos"],
    colors: ["1 Color", "Full color"],
    image: "/placeholders/box-hex.jpg",
    images: {
      front: "/products/018/018-front.webp",
      open:  "/products/018/018-open.webp",
      side:  "/products/018/018-lat.webp",
      scale: "/products/018/018-size.webp",
    },
    tag: "Mas Vendido",
  },
  {
    id: 19,
    ref: "Ref-019",
    name: "Porta papas",
    dimensions: { largo: 3.5, ancho: 7, alto: 10.5 },
    capacity: ["Papas", "acompañantes", "Bombones artesanales"],
    colors: ["1 Color", "Full color"],
    image: "/placeholders/box-hex.jpg",
    images: {
      front: "/products/019/019-front.webp",
      open:  "/products/019/019-open.webp",
      side:  "/products/019/019-lat.webp",
      scale: "/products/019/019-size.webp",
    },
    
  },
  {
    id: 20,
    ref: "Ref-020",
    name: "Tonicos",
    dimensions: { largo: 3.5, ancho: 3.5, alto: 11.5 },
    capacity: ["Tonicos", "Lociones", "Perfumes"],
    colors: ["1 Color", "Full color"],
    image: "/placeholders/box-hex.jpg",
    images: {
      front: "/products/020/020-front.webp",
      open:  "/products/020/020-open.webp",
      side:  "/products/020/020-lat.webp",
      scale: "/products/020/020-size.webp",
    },
    tag: "Premium",
    
  },

  {
    id: 24,
    ref: "Ref-024",
    name: "Salchipapas",
    dimensions: { largo: 14, ancho: 19, alto: 5 },
    capacity: ["Salchipapas", "Picadas", "Bombones artesanales"],
    colors: ["1 Color", "Full color"],
    image: "/placeholders/box-hex.jpg",
    images: {
      front: "/products/024/024-front.webp",
      open:  "/products/024/024-open.webp",
      side:  "/products/024/024-lat.webp",
      scale: "/products/024/024-size.webp",
    },
    
  },
 

];
