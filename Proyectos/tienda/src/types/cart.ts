export interface CartLine {
  productId: number;
  quantify: number;
}

export type Cart() = CartLine[];

