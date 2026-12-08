import 'bootstrap/dist/css/bootstrap.min.css';
import '@/styles/stylsheet.css';
import "./globals.css";
import { Outfit } from "next/font/google";
import ToasterProvider from '@/components/ToasterProvider';

const outfit = Outfit({
    subsets: ["latin"],
    weight: ["100","200","300","400","500","600","700","800","900"],
    display: "swap",
    variable: "--outfit-font",
});

export const metadata = {
    title: "Zarvya Admin Panel | Dashboard & Management",
    description: "Manage Zarvya's products, collections, categories, orders, enquiries, and website content through a centralized admin dashboard."
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className={outfit.variable}>
                {children}
                <ToasterProvider />
            </body>
        </html>
    )
}