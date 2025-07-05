
import { diamonds } from './data';

export const salesData = [
  { name: 'Jan', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'Feb', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'Mar', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'Apr', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'May', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'Jun', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'Jul', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'Aug', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'Sep', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'Oct', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'Nov', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'Dec', total: Math.floor(Math.random() * 5000) + 1000 },
];

export const mockUsers = [
  { id: 'USR-001', name: 'John Doe', email: 'john.d@example.com', role: 'Buyer', company: 'JD Jewelers', dateJoined: '2023-01-15' },
  { id: 'USR-002', name: 'Jane Smith', email: 'jane.s@example.com', role: 'Buyer', company: 'Smith Fine Gems', dateJoined: '2023-02-20' },
  { id: 'USR-003', name: 'Supplier One', email: 'contact@supplierone.com', role: 'Supplier', company: 'Global Diamond Source', dateJoined: '2023-03-10' },
  { id: 'USR-004', name: 'Peter Jones', email: 'peter.j@example.com', role: 'Buyer', company: 'The Diamond Galleria', dateJoined: '2023-04-05' },
  { id: 'USR-005', name: 'Supplier Two', email: 'sales@suppliertwo.net', role: 'Supplier', company: 'Prestige Gems Co.', dateJoined: '2023-05-21' },
];

export const mockPendingRegistrations = [
    { id: 'REG-001', companyName: 'Crystal Clear Diamonds', contactName: 'Maria Garcia', email: 'maria.g@ccdiamonds.com', role: 'Supplier', date: '2023-11-05', registrationNumber: 'UIN-555123' },
    { id: 'REG-002', companyName: 'Legacy Jewels', contactName: 'David Chen', email: 'd.chen@legacy.com', role: 'Buyer', date: '2023-11-04', registrationNumber: 'N/A' },
];

export const mockAdminOrders = [
  { id: 'ORD-001', product: diamonds[6], buyer: mockUsers[0], supplier: mockUsers[2], date: '2023-10-26', status: 'Pending', total: diamonds[6].price },
  { id: 'ORD-002', product: diamonds[7], buyer: mockUsers[1], supplier: mockUsers[4], date: '2023-10-25', status: 'Shipped', total: diamonds[7].price },
  { id: 'ORD-003', product: diamonds[8], buyer: mockUsers[3], supplier: mockUsers[2], date: '2023-10-24', status: 'Delivered', total: diamonds[8].price },
];
