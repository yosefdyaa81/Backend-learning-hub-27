/*
 Part 0 - The Buggy JavaScript
 const calculateOrderTotal = (items,discount) =>{
let total=0;
for (let i=0;i<items.length;i++){
    total+=items[i].price*items[i].quantity;

}
return total - discount;
}

const order ={
    customer :"layla",
    items :[{ price: "250 EGP", quantity: 2 }, { price: 100, quantity: 1 }]

}
console.log(calculateOrderTotal(order.items, 50));
console.log(order.shippingAddress.city);

 */

// ============================================================
// Part 1 - Add Types
// ============================================================
// const calculateOrderTotal = (items:{ price: number; quantity: number }[],discount: number) : number=>{
//     let total : number =0;

//     for (let i=0;i<items.length;i++){
//         total+=items[i].price*items[i].quantity;
//     }
//     return total - discount;
//     }

//const order ={
//  customer :"layla",
//  items :[{ price: "250 EGP", quantity: 2 }, { price: 100, quantity: 1 }]
// }
// console.log(calculateOrderTotal(order.items, 50));
// console.log(order.shippingAddress.city);




// ============================================================
// Part 2 - Order Status
// ============================================================

type OrderStatus="pending" | "shipped" | "delivered" | "cancelled";

const canCancelOrder = (status: OrderStatus): boolean => {
    if (status === "pending" || status === "shipped") {
        return true;
    } else {
        return false;
    }
}

console.log(canCancelOrder("pending"));
console.log(canCancelOrder("delivered"));
// console.log(canCancelOrder("refunded"));

// ============================================================
// Part 3 - Warehouse Bins
// ============================================================

type WarehouseBin = [number,number];
let bin1: WarehouseBin = [ 4, 12 ];
console.log(bin1); 
// let bin2: WarehouseBin = [12,"12" ];

// ============================================================
// Part 4 - Products and Orders
// ============================================================


// a) Interfaces //


interface Product {
    id: string;
    name: string;
    price: number;
    costPrice: number;
}
interface orderItem {
    product: Product;
    quantity: number;
}
interface Order {
    id: string;
    customer: string;
    items: orderItem[];
    status: OrderStatus;
    shippedAt?: string;
    readonly createdAt: string;
}

// b) Create some data //

let product1: Product = {
    id: "101",
    name: "koshari",
    price: 100,
    costPrice: 60
};

let pendingorder:Order = {
    id: "001",
    customer: "Layla",
    status: "pending",
    createdAt: new Date().toISOString(),
    items: [{ product: product1, quantity: 2 }]
};

// c) Ship it //

pendingorder.status = "shipped";
pendingorder.shippedAt = new Date().toISOString();
console.log(pendingorder);
// pendingOrder.status = "refunded";

// d) Test `readonly` //

// pendingorder.createdAt="2007-1-7";

// e) Update the total function //
const calculateOrderTotal = (items: orderItem[], discount: number =0): number => {
    let total: number = 0;
    
    for (let i = 0; i < items.length; i++) {
      total +=items[i].product.price * items[i].quantity;
    }
    return total - discount;
}

console.log(calculateOrderTotal(pendingorder.items));
// ============================================================
// Part 5 - Type Narrowing
// ============================================================

// declare array of products to test the function
let products: Product[]=[];
const findProductById = (id: string|number): Product | undefined => {
if (typeof id === "number") {
    id = id.toString();
}
return products.find((product) => {
    return product.id === id
});
}

products.push(product1);

console.log(findProductById("101"));
console.log(findProductById(101));



// ============================================================
// Part 6 - Generics
// ============================================================

const getFirst=(items :any[]):any|undefined=>{
    return items[0];
}
console.log(getFirst([1,2,3]));
console.log(getFirst(["a","b","c"]));
console.log(getFirst(pendingorder.items));


interface ApiResponse<T> {
  data: T;
  message: string;
}
let response1: ApiResponse<Order> = {
  data: pendingorder,
  message: "Order retrieved successfully"
};
let response2: ApiResponse<Product> = {
  data: product1,
  message: "Product retrieved successfully"
};

// response1.data="error";

// ============================================================
// Part 7 - Utility Types
// ============================================================
let NewProduct: Omit<Product, "id">;
let ProductPreview:Pick<Product,"id"|"name">;
let ProductUpdate: Partial<Omit<Product,"id">>;
let PublicProduct: Omit<Product,"costPrice">;

  NewProduct = {
    name: "mohsen",
    price: 50,
    costPrice: 30
};
ProductPreview = {
    id: "102",
    name: "mohsen"
};

ProductUpdate = {
    name: "mohsen"
}

PublicProduct = {
    id: "103",
    name: "mohsen",
    price: 50
    
}
 
console.log(NewProduct);
console.log(ProductPreview);
console.log(ProductUpdate);
console.log(PublicProduct);

const createProduct = (product: Omit<Product, "id">): Product => {
    return {...product , id: Math.random().toString()};
}

const updateProduct = (product: Product, changes: Partial<Omit<Product, "id">>): Product => {
    return {...product, ...changes};
};
console.log(product1);
console.log(updateProduct(product1, { price: 120 }));

const toPublicProduct = (product: Product): Omit<Product, "costPrice"> => {
    return { id: product.id, name: product.name, price: product.price };
};
console.log(toPublicProduct(product1));
// PublicProduct.costPrice=20;


