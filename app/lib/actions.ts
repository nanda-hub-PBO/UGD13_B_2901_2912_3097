'use server'

import pool from '@/lib/db'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export type State = {
  message?: string | null;
}

export async function createCargo(prevState: State, formData: FormData) {
  const itemWeight = Number(String(formData.get('itemWeight')).replace(',', '.'))
  const shippingPrice = Number(formData.get('shippingPrice'))

  try {
    const idResult = await pool.query('SELECT id FROM cargo');
    const lastNumber = idResult.rows.reduce((max, row) => {
      const parsedNumber = parseInt(row.id.replace(/\D/g, ''), 10);
      return isNaN(parsedNumber) ? max : Math.max(max, parsedNumber);
    }, 0);
    const nextNumber = lastNumber + 1;
    const newId = `C${String(nextNumber).padStart(3, '0')}`;
    const year = new Date().getFullYear();
    const newResi = `RESI-${year}-${String(nextNumber).padStart(4, '0')}`;

    const data = {
      id: newId,
      resi: newResi,
      shippingDate: formData.get('shippingDate'),
      senderName: formData.get('senderName'),
      receiverName: formData.get('receiverName'),
      phoneNumber: formData.get('phoneNumber'),
      originCity: formData.get('originCity'),
      destinationCity: formData.get('destinationCity'),
      itemType: formData.get('itemType'),
      itemName: formData.get('itemName'),
      itemWeight,
      shippingPrice,
      vehicleType: formData.get('vehicleType'),
      shippingType: formData.get('shippingType') || 'Biasa',
      deliveryStatus: formData.get('deliveryStatus') || 'Diproses',
      itemStatus: formData.get('itemStatus') || 'Pending',
      transactionStatus: formData.get('transactionStatus') || 'Pending',
      description: formData.get('description') || '',
    };

    await pool.query(
      `
      INSERT INTO cargo (
        id, resi, shipment_date, sender_name, receiver_name, phone_number,
        origin_city, destination_city, item_type, item_name, item_weight,
        shipping_price, vehicle_type, shipping_type, delivery_status, item_status,
        transaction_status, item_description
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18
      )
    `,
      [
        data.id,
        data.resi,
        data.shippingDate,
        data.senderName,
        data.receiverName,
        data.phoneNumber,
        data.originCity,
        data.destinationCity,
        data.itemType,
        data.itemName,
        data.itemWeight,
        data.shippingPrice,
        data.vehicleType,
        data.shippingType,
        data.deliveryStatus,
        data.itemStatus,
        data.transactionStatus,
        data.description,
      ]
    )
  } catch (error) {
    return {
      message: 'Database Error: Failed to Create Cargo.',
    }
  }

  revalidatePath('/admin/cargo')
  redirect('/admin/cargo')
}

export async function updateCargo(id: string, prevState: State, formData: FormData) {
  const itemWeight = Number(String(formData.get('itemWeight')).replace(',', '.'))
  const shippingPrice = Number(formData.get('shippingPrice'))

  const data = {
    shippingDate: formData.get('shippingDate'),
    senderName: formData.get('senderName'),
    receiverName: formData.get('receiverName'),
    phoneNumber: formData.get('phoneNumber'),
    originCity: formData.get('originCity'),
    destinationCity: formData.get('destinationCity'),
    itemType: formData.get('itemType'),
    itemName: formData.get('itemName'),
    itemWeight,
    shippingPrice,
    vehicleType: formData.get('vehicleType'),
    shippingType: formData.get('shippingType'),
    deliveryStatus: formData.get('deliveryStatus'),
    itemStatus: formData.get('itemStatus'),
    transactionStatus: formData.get('transactionStatus'),
    description: formData.get('description'),
  }

  try {
    await pool.query(
      `
      UPDATE cargo
      SET
        shipment_date = $1, sender_name = $2, receiver_name = $3, phone_number = $4,
        origin_city = $5, destination_city = $6, item_type = $7, item_name = $8,
        item_weight = $9, shipping_price = $10, vehicle_type = $11, shipping_type = $12,
        delivery_status = $13, item_status = $14, transaction_status = $15, item_description = $16
      WHERE id = $17
    `,
      [
        data.shippingDate,
        data.senderName,
        data.receiverName,
        data.phoneNumber,
        data.originCity,
        data.destinationCity,
        data.itemType,
        data.itemName,
        data.itemWeight,
        data.shippingPrice,
        data.vehicleType,
        data.shippingType,
        data.deliveryStatus,
        data.itemStatus,
        data.transactionStatus,
        data.description,
        id,
      ]
    )
  } catch (error) {
    return { message: 'Database Error: Failed to Update Cargo.' }
  }

  revalidatePath('/admin/cargo')
  redirect('/admin/cargo')
}

export async function deleteCargo(id: string) {
  try {
    await pool.query('DELETE FROM cargo WHERE id = $1', [id])
    revalidatePath('/admin/cargo')
    return { message: 'Deleted Cargo.' }
  } catch (error) {
    return { message: 'Database Error: Failed to Delete Cargo.' }
  }
}
