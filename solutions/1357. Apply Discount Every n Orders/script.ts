export {Cashier}

class Cashier {
    private readonly customersPerDiscount: number
    private readonly discount: number
    private readonly priceById: Map<number, number>
    private customerCount: number

    constructor(customersPerDiscount: number, discount: number, products: number[], prices: number[]) {
        this.customersPerDiscount = customersPerDiscount
        this.discount = discount
        this.priceById = new Map<number, number>()
        this.customerCount = 0

        for (let index: number = 0; index < products.length; index++) {
            this.priceById.set(products[index], prices[index])
        }
    }

    getBill(product: number[], amount: number[]): number {
        this.customerCount++

        let bill: number = 0
        for (let index: number = 0; index < product.length; index++) {
            const price: number = this.priceById.get(product[index]) ?? 0

            bill += amount[index] * price
        }

        const isDiscountCustomer: boolean = this.customerCount % this.customersPerDiscount === 0

        if (isDiscountCustomer) {
            bill = bill * (100 - this.discount) / 100
        }

        return bill
    }
}
