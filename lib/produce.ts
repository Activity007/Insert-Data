export type ProductRespone = {
    id : number;
    title : string;
    slug : string;
    price : number;
    description : string;
    category : Category;
    images : [""]
}

export type Category = {
    id : number;
    name : string;
}