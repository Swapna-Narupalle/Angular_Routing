import { Injectable } from "@angular/core";

@Injectable({providedIn : "root"})
export class OrdersService {
    getOrders() {
        return [
            {
                Id: 1,
                Ordername: "Veg",
                Orderprice: "150Rs"
            },
            {
                Id: 2,
                Ordername: "Non-Veg",
                Orderprice: "400Rs"
            },
            {
                Id: 3,
                Ordername: "Cake",
                Orderprice: "500Rs"
            },
            {
                Id: 4,
                Ordername: "Desserts",
                Orderprice: "600Rs"
            }
        ];
    }
}