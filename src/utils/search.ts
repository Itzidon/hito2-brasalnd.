import { Order, Restaurant } from "../types/models";

// Total de ventas
export function calculateTotalSales(
  orders: Order[]
): number {
  return orders.reduce((total, order) => {
    return total + order.total;
  }, 0);
}

// Promedio de ventas
export function calculateAverageSales(
  orders: Order[]
): number {
  if (orders.length === 0) {
    return 0;
  }

  return calculateTotalSales(orders) / orders.length;
}

// Restaurante con más ventas
export function getTopRestaurant(
  restaurants: Restaurant[]
): Restaurant | undefined {
  return restaurants.reduce((top, restaurant) => {
    if (!top || restaurant.dailySales > top.dailySales) {
      return restaurant;
    }

    return top;
  }, undefined as Restaurant | undefined);
}