import React, { useState } from 'react';
import './App.css';
import Header from './components/Header/Header';
import UserCard from './components/UserCard/UserCard';
import ProductList from './components/ProductList/ProductList';
import Button from './components/Button/Button';

import avatar1 from './assets/user.jpg';
import avatar2 from './assets/user.jpg';
import avatar3 from './assets/user.jpg';
import laptopImg from './assets/laptop.jpg';
import phoneImg from './assets/phone.jpg';
import bookImg from './assets/book.jpg';
import mouseImg from './assets/mouse.jpg';

const initialUsers = [
  {
    id: 1,
    name: 'Ahmad Rizki',
    email: 'ahmad.rizki@example.com',
    role: 'Admin',
    avatar: avatar1,
    isActive: true,
  },
  {
    id: 2,
    name: 'Sari Dewi',
    email: 'sari.dewi@example.com',
    role: 'User',
    avatar: avatar2,
    isActive: true,
  },
  {
    id: 3,
    name: 'Budi Santoso',
    email: 'budi.santoso@example.com',
    role: 'Moderator',
    avatar: avatar3,
    isActive: false,
  },
];

const initialProducts = [
  {
    id: 'p1',
    name: 'Laptop ASUS VivoBook',
    price: 8500000,
    category: 'Elektronik',
    image: laptopImg,
    stock: 5,
  },
  {
    id: 'p2',
    name: 'Smartphone Iphone 17',
    price: 4300000,
    category: 'Elektronik',
    image: phoneImg,
    stock: 0,
  },
  {
    id: 'p3',
    name: 'Buku Pemrograman React',
    price: 150000,
    category: 'Buku',
    image: bookImg,
    stock: 12,
  },
  {
    id: 'p4',
    name: 'Mouse Wireless Logitech',
    price: 250000,
    category: 'Aksesoris',
    image: mouseImg,
    stock: 8,
  },
];

const loggedInUser = {
  name: 'Admin',
  avatar: avatar1,
};

function App() {
  const [users, setUsers] = useState(initialUsers);
  const [products, setProducts] = useState(initialProducts);

  const handleEditUser = (id) => {
    console.log('Edit user with id:', id);
  };

  const handleDeleteUser = (id) => {
    console.log('Delete user with id:', id);
    setUsers(users.filter((user) => user.id !== id));
  };

  const handleAddUser = () => {
    console.log('Adding new user...');
  };

  const handleAddToCart = (product) => {
    console.log('Added to cart:', product.name);
  };

  const handleAddProduct = () => {
    console.log('Adding new product...');
  };

  return (
    <div className="App">
      <Header
        title="Demo Komponen React dengan Props"
        subtitle="Membangun UI yang Reusable dan Dinamis"
        user={loggedInUser}
      />

      <main className="App-main">
        <section>
          <div className="section-header">
            <h2>Manajemen Pengguna ({users.length} users)</h2>
            <Button variant="success" onClick={handleAddUser}>
              Tambah User
            </Button>
          </div>
          <div className="users-grid">
            {users.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                onEdit={handleEditUser}
                onDelete={handleDeleteUser}
              />
            ))}
          </div>
        </section>

        <section>
          <div className="section-header">
            <h2>Katalog Produk</h2>
            <Button variant="primary" onClick={handleAddProduct}>
              Tambah Produk
            </Button>
          </div>
          <ProductList
            products={products}
            onAddToCart={handleAddToCart}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
