import pool from '@/lib/db'
import { Cargo, CargoTableType } from './definitions'

const ITEMS_PER_PAGE = 4

export async function fetchFilteredCargo(
  query: string,
  currentPage: number,
) {
  const offset = (currentPage - 1) * ITEMS_PER_PAGE

  try {
    const cargo = await pool.query<CargoTableType>(
      `
      SELECT *
      FROM cargo
      WHERE
        LOWER(resi) LIKE LOWER($1) OR
        LOWER(sender_name) LIKE LOWER($1) OR
        LOWER(receiver_name) LIKE LOWER($1) OR
        LOWER(item_name) LIKE LOWER($1)
      ORDER BY id DESC
      LIMIT $2 OFFSET $3
      `,
      [`%${query}%`, ITEMS_PER_PAGE, offset]
    )

    return cargo.rows.map(row => ({
      id: row.id,
      resi: row.resi,
      shippingDate: row.shipping_date ?? row.shipment_date ?? row.shippingDate,
      senderName: row.sender_name ?? row.senderName,
      receiverName: row.receiver_name ?? row.receiverName,
      phoneNumber: row.phone_number ?? row.phoneNumber,
      originCity: row.origin_city ?? row.originCity,
      destinationCity: row.destination_city ?? row.destinationCity,
      itemType: row.item_type ?? row.itemType,
      itemName: row.item_name ?? row.itemName,
      itemWeight: row.item_weight ?? row.itemWeight ? Number(row.item_weight ?? row.itemWeight) : null,
      shippingPrice: row.shipping_price ?? row.shippingPrice ? Number(row.shipping_price ?? row.shippingPrice) : 0,
      vehicleType: row.vehicle_type ?? row.vehicleType,
      shippingType: row.shipping_type ?? row.shippingType,
      deliveryStatus: row.delivery_status ?? row.deliveryStatus,
      itemStatus: row.item_status ?? row.itemStatus,
      transactionStatus: row.transaction_status ?? row.transactionStatus,
      description: row.description ?? row.item_description
    }))
  } catch (error) {
    console.error('Database Error:', error)
    throw new Error('Failed to fetch cargo.')
  }
}

export async function fetchCargoPages(query: string) {
  try {
    const count = await pool.query(
      `SELECT COUNT(*)
      FROM cargo
      WHERE
        LOWER(resi) LIKE LOWER($1) OR
        LOWER(sender_name) LIKE LOWER($1) OR
        LOWER(receiver_name) LIKE LOWER($1) OR
        LOWER(item_name) LIKE LOWER($1)
    `,
      [`%${query}%`]
    )

    const totalPages = Math.max(1, Math.ceil(Number(count.rows[0].count) / ITEMS_PER_PAGE))
    return totalPages
  } catch (error) {
    console.error('Database Error:', error)
    throw new Error('Failed to fetch total number of cargo.')
  }
}

export async function fetchCargoById(id: string) {
  try {
    const data = await pool.query<CargoTableType>(
      `
      SELECT *
      FROM cargo
      WHERE id = $1
    `,
      [id]
    )

    const row = data.rows[0]
    if (!row) {
      return null
    }

    return {
      id: row.id,
      resi: row.resi,
      shippingDate: row.shipping_date ?? row.shipment_date ?? row.shippingDate,
      senderName: row.sender_name ?? row.senderName,
      receiverName: row.receiver_name ?? row.receiverName,
      phoneNumber: row.phone_number ?? row.phoneNumber,
      originCity: row.origin_city ?? row.originCity,
      destinationCity: row.destination_city ?? row.destinationCity,
      itemType: row.item_type ?? row.itemType,
      itemName: row.item_name ?? row.itemName,
      itemWeight: row.item_weight ?? row.itemWeight ? Number(row.item_weight ?? row.itemWeight) : null,
      shippingPrice: row.shipping_price ?? row.shippingPrice ? Number(row.shipping_price ?? row.shippingPrice) : 0,
      vehicleType: row.vehicle_type ?? row.vehicleType,
      shippingType: row.shipping_type ?? row.shippingType,
      deliveryStatus: row.delivery_status ?? row.deliveryStatus,
      itemStatus: row.item_status ?? row.itemStatus,
      transactionStatus: row.transaction_status ?? row.transactionStatus,
      description: row.description ?? row.item_description
    } as Cargo
  } catch (error) {
    console.error('Database Error:', error)
    throw new Error('Failed to fetch cargo.')
  }
}
