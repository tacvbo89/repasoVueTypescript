import {ref} from "vue"
interface Product{
  id:number,
  name:string;
  quantity:number;
}
const products = ref<Product[]>([
  {
    id:1,
    name:'Camiseta',
    quantity:10
  },
  {
    id:2,
    name:'pantalon',
    quantity:10
  },
  {
    id:3,
    name:'jogger',
    quantity:10
  },
  {
    id:4,
    name:'sudadera',
    quantity:10
  },
  {
    id:5,
    name:'short',
    quantity:10
  },
]);
export const useProduct =()=>{
const handleIncrement = (idx:number)=>{
  const product = findProduct(idx);
  if (!product) return;
  product.quantity++;
}
const handleDecrement = (idx:number)=>{
  const product = findProduct(idx);
  if (!product) return;
  if (product.quantity<=0) return;
  product.quantity--;
}

const findProduct =(idx:number):Product | undefined =>{
  return products.value.find(item=>item.id===idx);
}    
return{
    products,
    handleIncrement,
    handleDecrement,
}

}
