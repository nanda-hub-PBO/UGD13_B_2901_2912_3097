export type Cargo = {
  id: string
  resi: string
  shippingDate: string
  senderName: string
  receiverName: string
  phoneNumber: string
  originCity: string
  destinationCity: string
  itemType: string
  itemName: string
  itemWeight: number | null
  shippingPrice: number
  vehicleType: string
  shippingType: string
  deliveryStatus: string
  itemStatus: string
  transactionStatus: string
  description?: string
}

// In the database, the column names are snake_case.
export type CargoTableType = {
  id: string
  resi: string
  shipping_date: string
  sender_name: string
  receiver_name: string
  phone_number: string
  origin_city: string
  destination_city: string
  item_type: string
  item_name: string
  item_weight: number | null
  shipping_price: number
  vehicle_type: string
  shipping_type: string
  delivery_status: string
  item_status: string
  transaction_status: string
  description?: string
}
