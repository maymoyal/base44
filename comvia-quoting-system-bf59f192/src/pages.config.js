import Customers from './pages/Customers';
import Home from './pages/Home';
import NewQuote from './pages/NewQuote';
import Products from './pages/Products';
import Quotes from './pages/Quotes';
import Suppliers from './pages/Suppliers';
import __Layout from './Layout.jsx';


export const PAGES = {
    "Customers": Customers,
    "Home": Home,
    "NewQuote": NewQuote,
    "Products": Products,
    "Quotes": Quotes,
    "Suppliers": Suppliers,
}

export const pagesConfig = {
    mainPage: "NewQuote",
    Pages: PAGES,
    Layout: __Layout,
};