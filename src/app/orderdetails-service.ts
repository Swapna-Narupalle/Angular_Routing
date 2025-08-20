import { Injectable } from "@angular/core";

@Injectable({ providedIn: "root" })
export class OrdersDetailsService {
    getOrders() {
        return [
            {
                Id: 1,
                Ordername: "Veg",
                Orderprice: "150Rs",
                Location: "Hyderabd",
                DeleveryDate: "21-08-2025",
                Service: "Zomoto",
                ContactNo: 9010244141,
                FeebackFromCustomers: "Yes , this is good . rating 3/5"
            },
            {
                Id: 2,
                Ordername: "Non-Veg",
                Orderprice: "400Rs",
                Location: "Bangolroe",
                DeleveryDate: "21-08-2025",
                Service: "swiggy",
                ContactNo: 9493035428,
                FeebackFromCustomers: "Yes , this is good . rating 4/5"
            },
            {
                Id: 3,
                Ordername: "Cake",
                Orderprice: "500Rs",
                Location: "Chennai",
                DeleveryDate: "21-08-2025",
                Service: "Zepto",
                ContactNo: 6302486461,
                FeebackFromCustomers: "Yes , this is good . rating 5/5"
            },
            {
                Id: 4,
                Ordername: "Desserts",
                Orderprice: "600Rs",
                Location: "Bangolroe",
                DeleveryDate: "21-08-2025",
                Service: "Instamart",
                ContactNo: 7205655890,
                FeebackFromCustomers: "Yes , this is good . rating 4/5"
            }
        ];
    }
}