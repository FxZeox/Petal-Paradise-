'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import ProductForm from '@/components/ProductForm';
import { Product } from '@/types';
import Image from 'next/image';
import Link from 'next/link';

interface EditableProduct {
  _id: string;
  name: string;
  price: string;
  description: string;
  image: string;
  whatsapp: string;
}

export default function AdminDashboard() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<EditableProduct | null>(null);
  const [adminToken, setAdminToken] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      router.push('/admin/login');
      return;
    }
    setAdminToken(token);
    fetchProducts();
  }, [router]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/products');
      if (!response.ok) throw new Error('Failed to fetch products');
      const data = await response.json();
      setProducts(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return;
    }

    try {
      await axios.delete(`/api/products?id=${id}`, {
        headers: {
          Authorization: `Bearer ${adminToken}`,
        },
      });
      setProducts(products.filter((p) => p._id !== id));
    } catch (err) {
      alert('Failed to delete product');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    router.push('/admin/login');
  };

  if (!adminToken) {
    return null;
  }

  return (
    <main className="min-h-screen bg-transparent text-slate-900">
      <nav className="sticky top-0 z-40 border-b border-white/40 bg-[linear-gradient(180deg,rgba(255,253,248,0.92),rgba(255,249,239,0.78))] backdrop-blur-xl dark:border-white/10 dark:bg-[linear-gradient(180deg,rgba(13,20,34,0.95),rgba(17,26,42,0.9))]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <Image
              src="/brand-images/logo"
              alt="Petal Paradise logo"
              width={42}
              height={42}
              className="h-10 w-10 object-contain dark:hidden"
              unoptimized
            />
            <Image
              src="/brand-images/logo-dark.png"
              alt="Petal Paradise logo"
              width={42}
              height={42}
              className="hidden h-10 w-10 object-contain dark:block"
              unoptimized
            />
            <div className="min-w-0">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Petal Paradise</p>
              <h1 className="truncate font-display text-2xl font-semibold text-slate-900 dark:text-white">
                Admin Dashboard
              </h1>
            </div>
          </div>
          <div className="flex w-full items-center gap-2 sm:w-auto">
            <Link
              href="/"
              className="flex-1 rounded-full bg-white/80 px-4 py-2 text-center text-xs font-semibold uppercase tracking-[0.14em] text-slate-800 shadow-[0_10px_24px_rgba(25,48,78,0.08)] transition-all hover:-translate-y-0.5 hover:bg-white sm:flex-none"
            >
              View Store
            </Link>
            <button
              onClick={handleLogout}
              className="flex-1 rounded-full bg-[linear-gradient(135deg,#1f4f88,#d8b15b)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-[0_12px_26px_rgba(31,79,136,0.2)] transition-all hover:-translate-y-0.5 sm:flex-none"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-2 text-[0.72rem] font-semibold uppercase tracking-[0.36em] text-slate-500 dark:text-slate-400">
              Store Manager
            </p>
            <h2 className="font-display text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">Product Management</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Add, edit, and delete your products (bracelets & flowers)</p>
          </div>
          <button
            onClick={() => {
              setEditingProduct(null);
              setShowForm(true);
            }}
            className="w-full rounded-full bg-[linear-gradient(135deg,#1f4f88,#d8b15b)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-[0_16px_32px_rgba(31,79,136,0.22)] transition-all hover:-translate-y-0.5 sm:w-auto"
          >
            + Add New Product
          </button>
        </div>

        {showForm && (
          <ProductForm
            adminToken={adminToken}
            onSuccess={() => {
              setShowForm(false);
              setEditingProduct(null);
              fetchProducts();
            }}
            onCancel={() => {
              setShowForm(false);
              setEditingProduct(null);
            }}
            initialData={editingProduct ?? undefined}
          />
        )}

        {loading ? (
          <div className="flex min-h-96 items-center justify-center">
            <div className="rounded-[32px] bg-white/75 px-10 py-12 shadow-[0_22px_60px_rgba(28,54,86,0.12)] backdrop-blur">
              <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-[#d8b15b]/25 border-t-[#d8b15b]" />
            </div>
          </div>
        ) : error ? (
          <div className="rounded-[28px] bg-white/85 p-8 text-center shadow-[0_22px_60px_rgba(28,54,86,0.12)]">
            <p className="font-semibold text-red-800">Error loading products</p>
            <p className="mt-2 text-sm text-red-700">{error}</p>
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-[28px] bg-white/85 p-8 text-center shadow-[0_22px_60px_rgba(28,54,86,0.12)] sm:p-12">
            <p className="font-display text-3xl font-semibold text-slate-900">No products yet</p>
            <p className="mt-3 text-sm text-slate-600">Create your first bracelet or flower bouquet to get started</p>
            <button
              onClick={() => {
                setEditingProduct(null);
                setShowForm(true);
              }}
              className="mt-5 rounded-full bg-[linear-gradient(135deg,#1f4f88,#d8b15b)] px-6 py-3 text-sm font-semibold text-white"
            >
              Add First Product
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-[28px] bg-white/90 shadow-[0_22px_60px_rgba(28,54,86,0.12)]">
            <table className="w-full min-w-[680px]">
              <thead className="bg-[linear-gradient(135deg,#1f4f88,#d8b15b)] text-white">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.16em]">Image</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.16em]">Name</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.16em]">Price</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.16em]">TikTok</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.16em]">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f4ead7]">
                {products.map((product) => (
                  <tr key={product._id} className="transition-colors hover:bg-[#fff8ec]">
                    <td className="px-4 py-3">
                      <div className="relative h-12 w-12 overflow-hidden rounded-2xl">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-display text-lg font-semibold text-slate-900">{product.name}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-display text-lg font-semibold text-[#c4953d]">Rs {product.price}</p>
                    </td>
                    <td className="px-4 py-3">
                      {product.whatsapp?.startsWith('http') ? (
                        <a
                          href={product.whatsapp}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-semibold text-[#1f4f88] hover:text-[#b9872e]"
                        >
                          Open Link
                        </a>
                      ) : (
                        <span className="text-xs text-slate-400">Not set</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setEditingProduct({
                              _id: product._id,
                              name: product.name,
                              price: product.price.toString(),
                              description: product.description || '',
                              image: product.image,
                              whatsapp: product.whatsapp,
                            });
                            setShowForm(true);
                          }}
                          className="rounded-full bg-[#f7f1e6] px-3 py-1 text-xs font-semibold text-[#8a6a2d] transition-all hover:bg-[#efe3cc]"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(product._id)}
                          className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-500 transition-all hover:bg-red-100"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}
