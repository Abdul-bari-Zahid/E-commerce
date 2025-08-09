// import { createSlice }  from "@reduxjs/toolkit";

// const initialState = {
//     products: [],
//     searchTerm:'',
//     filteredData: []
// }

// const productSlice = createSlice({
//     name: "products",
//     initialState,
//     reducers : {
//         setProducts(state, action){
//             state.products = action.payload

//         },
//         setSearchTerm(state, action){
//             state.searchTerm =action.payload
//             state.filteredData =state.products.filter(product =>
//                  product.name.toLowerCase().includes(this.state.searchTerm.toLowerCase())
                          

//             )
//         }
//     }, 
// })


// export const  { setProducts , setSearchTerm} = productSlice.actions;
// export default productSlice.reducer;
























import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    products: [],
    searchTerm: '',
    filteredData: []
}

const productSlice = createSlice({
    name: "products",
    initialState,
    reducers: {
        setProducts(state, action) {
            state.products = action.payload;
        },
        setSearchTerm(state, action) {
            const searchTerm = action.payload || ""; // Get search term safely
            state.searchTerm = searchTerm;

            // If the search term is empty, show all products, otherwise filter
            if (searchTerm === "") {
                state.filteredData = state.products;
            } else {
                state.filteredData = state.products.filter(product =>
                    product.title.toLowerCase().includes(searchTerm.toLowerCase())
                );
            }
        }
    },
});

export const { setProducts, setSearchTerm } = productSlice.actions;
export default productSlice.reducer;





















// import { createSlice } from "@reduxjs/toolkit";

// const initialState = {
//     products: [],
//     searchTerm: '',
//     filteredData: []
// }

// const productSlice = createSlice({
//     name: "products", // This determines the state path: state.products
//     initialState,
//     reducers: {
//         setProducts(state, action) {
//             state.products = action.payload;
//             // Update filteredData whenever products change
//             state.filteredData = action.payload;
//         },
//         setSearchTerm(state, action) {
//             state.searchTerm = action.payload;
//             const searchTermLower = action.payload.toLowerCase();
//             state.filteredData = state.products.filter(product => 
//                 product.name.toLowerCase().includes(searchTermLower)
//             );
//         }
//     },
// });

// export const { setProducts, setSearchTerm } = productSlice.actions;
// export default productSlice.reducer;