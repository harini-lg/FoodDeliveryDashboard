
import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Signup from './pages/Signup'

import {
  LayoutDashboard,
  Users,
  ShoppingBag,
  Search,
  Bell,
  Clock,
  CheckCircle,
  Menu,
  X,
  ArrowLeft,
  Phone,
  Package,
  LogOut,
  UserPlus,
  Utensils,
  TrendingUp,
  Mail,
  MapPin,
  ChevronRight
} from 'lucide-react'

function Dashboard() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [activeTab, setActiveTab] = useState('All')
  const [selectedCustomer, setSelectedCustomer] = useState(null)

  const [customers, setCustomers] = useState([])
  const [orders, setOrders] = useState([])

  const [activeSection, setActiveSection] = useState('Dashboard')
  const [orderFilter, setOrderFilter] = useState('All')
  const [orderDateFilter, setOrderDateFilter] = useState('')

  const [loading, setLoading] = useState(true)
  const [ordersLoading, setOrdersLoading] = useState(true)

  const [error, setError] = useState('')
  const [ordersError, setOrdersError] = useState('')

  const [showForm, setShowForm] = useState(false)
  const [saving, setSaving] = useState(false)
  const [formMessage, setFormMessage] = useState('')

  const [newCustomer, setNewCustomer] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  })

  // Fetch customers from MongoDB
  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const token = localStorage.getItem('token')

        const response = await fetch(
          'http://localhost:5000/api/customers',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Unable to fetch customers')
        }

        setCustomers(data)
      } catch (err) {
        setError(err.message || 'Unable to fetch customers')
      } finally {
        setLoading(false)
      }
    }

    fetchCustomers()
  }, [])

  // Fetch orders from MongoDB
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem('token')

        const response = await fetch(
          'http://localhost:5000/api/orders',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Unable to fetch orders')
        }

        setOrders(data)
      } catch (err) {
        setOrdersError(err.message || 'Unable to fetch orders')
      } finally {
        setOrdersLoading(false)
      }
    }

    fetchOrders()
  }, [])

  // Add customer
  const handleAddCustomer = async (e) => {
    e.preventDefault()
    setSaving(true)
    setFormMessage('')

    try {
      const token = localStorage.getItem('token')

      const response = await fetch(
        'http://localhost:5000/api/customers',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(newCustomer)
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to add customer')
      }

      setCustomers(previous => [data.customer, ...previous])

      setNewCustomer({
        name: '',
        email: '',
        phone: '',
        address: ''
      })

      setShowForm(false)
      setFormMessage('Customer added successfully!')
    } catch (err) {
      setFormMessage(err.message)
    } finally {
      setSaving(false)
    }
  }

  // Delete customer
  const handleDeleteCustomer = async (customerId) => {
    if (!window.confirm('Are you sure you want to delete this customer?')) {
      return
    }

    try {
      const token = localStorage.getItem('token')

      const response = await fetch(
        `http://localhost:5000/api/customers/${customerId}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to delete customer')
      }

      setCustomers(previous =>
        previous.filter(customer => customer._id !== customerId)
      )

      setSelectedCustomer(null)
      alert('Customer deleted successfully!')
    } catch (err) {
      alert(err.message)
    }
  }

  // Edit customer
  const handleEditCustomer = async (customer) => {
    const name = window.prompt('Enter customer name:', customer.name)
    if (name === null || !name.trim()) return

    const email = window.prompt('Enter customer email:', customer.email)
    if (email === null || !email.trim()) return

    const phone = window.prompt(
      'Enter phone number:',
      customer.phone || ''
    )
    if (phone === null) return

    const address = window.prompt(
      'Enter address:',
      customer.address || ''
    )
    if (address === null) return

    try {
      const token = localStorage.getItem('token')

      const response = await fetch(
        `http://localhost:5000/api/customers/${customer._id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            phone,
            address
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to update customer')
      }

      setCustomers(previous =>
        previous.map(item =>
          item._id === customer._id ? data.customer : item
        )
      )

      if (selectedCustomer?._id === customer._id) {
        setSelectedCustomer(data.customer)
      }

      alert('Customer updated successfully!')
    } catch (err) {
      alert(err.message)
    }
  }

  // Logout
  const handleLogout = () => {
    localStorage.removeItem('token')
    window.location.href = '/login'
  }

  // Dashboard statistics
  const stats = [
    {
      title: 'Total Orders',
      value: orders.length.toString(),
      change: 'From MongoDB',
      icon: ShoppingBag,
      color: 'text-blue-600',
      bg: 'bg-blue-50'
    },
    {
      title: 'Pending Orders',
      value: orders.filter(
        order => order.status === 'Pending'
      ).length.toString(),
      change: 'Currently pending',
      icon: Clock,
      color: 'text-orange-600',
      bg: 'bg-orange-50'
    },
    {
      title: 'Delivered Orders',
      value: orders.filter(
        order => order.status === 'Delivered'
      ).length.toString(),
      change: 'Successfully delivered',
      icon: CheckCircle,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50'
    },
    {
      title: 'Total Customers',
      value: customers.length.toString(),
      change: 'From MongoDB',
      icon: Users,
      color: 'text-purple-600',
      bg: 'bg-purple-50'
    }
  ]

  // Search and filter customers
  const filteredCustomers = customers.filter(customer => {
    const searchText = search.toLowerCase()

    const matchesSearch =
      (customer.name || '').toLowerCase().includes(searchText) ||
      (customer.phone || '').includes(search) ||
      (customer.email || '').toLowerCase().includes(searchText)

    const matchesTab =
      activeTab === 'All' || customer.status === activeTab

    return matchesSearch && matchesTab
  })

    // Filter orders by status and date
  const filteredOrders = orders.filter(order => {
    const matchesStatus =
      orderFilter === 'All' || order.status === orderFilter

    const orderDate = new Date(order.orderDate)

    const formattedDate = [
      orderDate.getFullYear(),
      String(orderDate.getMonth() + 1).padStart(2, '0'),
      String(orderDate.getDate()).padStart(2, '0')
    ].join('-')

    const matchesDate =
      !orderDateFilter || formattedDate === orderDateFilter

    return matchesStatus && matchesDate
  })

  // Get customer's orders
  const getCustomerOrders = (customerId) => {
    return orders.filter(order => {
      const orderCustomerId =
        order.customer?._id || order.customer

      return String(orderCustomerId) === String(customerId)
    })
  }
  // Get customer's latest order
  const getLatestCustomerOrder = (customerId) => {
    const customerOrders = getCustomerOrders(customerId)

    if (customerOrders.length === 0) {
      return null
    }

    return [...customerOrders].sort(
      (a, b) => new Date(b.orderDate) - new Date(a.orderDate)
    )[0]
  }
  // Customer status styling
  const getStatusStyle = (status) => {
    if (status === 'Active') {
      return 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
    }

    return 'bg-orange-50 text-orange-700 ring-1 ring-orange-200'
  }

  // Order status styling
  const getOrderStatusStyle = (status) => {
    if (status === 'Delivered') {
      return 'bg-emerald-50 text-emerald-700'
    }

    if (status === 'Cancelled') {
      return 'bg-red-50 text-red-700'
    }

    return 'bg-orange-50 text-orange-700'
  }

  return (
    <div className="min-h-screen bg-[#f6f8f7] text-slate-800">

      {/* Mobile Overlay */}
      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-30 bg-slate-950/40 backdrop-blur-sm md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-100 bg-white p-6 shadow-sm transition-transform duration-300 md:translate-x-0 ${
          menuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-12 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-green-600 text-white shadow-lg shadow-green-200">
            <Utensils size={23} />
          </div>

          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
              Food<span className="text-green-600">Dash</span>
            </h1>
            <p className="text-xs text-slate-400">
              Restaurant Management
            </p>
          </div>
        </div>

        <p className="mb-4 px-3 text-xs font-bold uppercase tracking-widest text-slate-400">
          Workspace
        </p>

        <nav className="space-y-2">
{/* Filter orders */}
          <button
            onClick={() => {
              setActiveSection('Dashboard')
              setSelectedCustomer(null)
              setMenuOpen(false)
            }}
            className={`flex w-full items-center gap-3 rounded-xl px-4 py-3.5 font-semibold transition ${
              activeSection === 'Dashboard'
                ? 'bg-green-50 text-green-700'
                : 'text-slate-500 hover:bg-slate-50 hover:text-green-700'
            }`}
          >
            <LayoutDashboard size={20} />
            Dashboard
          </button>

          <button
            onClick={() => {
              setActiveSection('Customers')
              setSelectedCustomer(null)
              setMenuOpen(false)

              setTimeout(() => {
                document
                  .getElementById('customers')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }, 100)
            }}
            className={`flex w-full items-center gap-3 rounded-xl px-4 py-3.5 font-semibold transition ${
              activeSection === 'Customers'
                ? 'bg-green-50 text-green-700'
                : 'text-slate-500 hover:bg-slate-50 hover:text-green-700'
            }`}
          >
            <Users size={20} />
            Customers
          </button>

          <button
            onClick={() => {
              setActiveSection('Orders')
              setSelectedCustomer(null)
              setMenuOpen(false)
            }}
            className={`flex w-full items-center gap-3 rounded-xl px-4 py-3.5 font-semibold transition ${
              activeSection === 'Orders'
                ? 'bg-green-50 text-green-700'
                : 'text-slate-500 hover:bg-slate-50 hover:text-green-700'
            }`}
          >
            <ShoppingBag size={20} />
            Orders
          </button>

        </nav>

        <div className="mt-auto rounded-2xl bg-green-50 p-4">
          <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-green-100 text-green-700">
            <TrendingUp size={19} />
          </div>

          <h3 className="font-bold text-slate-800">
            Grow your business
          </h3>

          <p className="mt-1 text-xs leading-5 text-slate-500">
            Manage your restaurant and keep customers happy.
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="mt-5 flex items-center gap-3 rounded-xl px-4 py-3 text-red-500 transition hover:bg-red-50"
        >
          <LogOut size={19} />
          <span className="font-semibold">Logout</span>
        </button>
      </aside>

      {/* Main Content */}
      <main className="min-h-screen md:ml-64">

        {/* Header */}
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-100 bg-white/90 px-5 py-4 backdrop-blur-xl md:px-9">

          <div className="flex items-center gap-3">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="rounded-xl p-2 text-slate-600 hover:bg-slate-100 md:hidden"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            <div>
              <h2 className="text-lg font-bold text-slate-900 md:text-xl">
                {selectedCustomer
                  ? 'Customer Profile'
                  : activeSection === 'Orders'
                    ? 'Orders Management'
                    : activeSection === 'Customers'
                      ? 'Customer Management'
                      : 'Dashboard Overview'}
              </h2>

              <p className="hidden text-xs text-slate-400 sm:block">
                Welcome to your restaurant workspace
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-3 border-l border-slate-100 pl-4 sm:flex">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 font-bold text-green-700">
                FD
              </div>

              <div>
                <p className="text-sm font-bold text-slate-800">
                  Admin
                </p>
                <p className="text-xs text-slate-400">
                  Restaurant Manager
                </p>
              </div>
            </div>
          </div>
        </header>

        <section className="space-y-8 p-5 md:p-9">

          {/* Customer Details */}
          {selectedCustomer ? (

            <div className="animate-[fadeIn_0.4s_ease-out]">

              <button
                onClick={() => setSelectedCustomer(null)}
                className="mb-6 flex items-center gap-2 text-sm font-semibold text-green-700 transition hover:-translate-x-1"
              >
                <ArrowLeft size={18} />
                Back to Customers
              </button>

              <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">

                <div className="h-28 bg-gradient-to-r from-green-600 via-emerald-500 to-teal-400" />

                <div className="px-6 pb-7">

                  <div className="-mt-12 flex flex-wrap items-end justify-between gap-4">

                    <div className="flex items-end gap-4">
                      <div className="flex h-24 w-24 items-center justify-center rounded-3xl border-4 border-white bg-green-100 text-4xl font-bold text-green-700 shadow-md">
                        {selectedCustomer.name?.charAt(0) || 'C'}
                      </div>

                      <div className="pb-2">
                        <h2 className="text-2xl font-extrabold text-slate-900">
                          {selectedCustomer.name}
                        </h2>

                        <p className="text-sm text-slate-400">
                          Customer ID: #{selectedCustomer._id.slice(-6)}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`rounded-full px-4 py-2 text-xs font-bold ${getStatusStyle(selectedCustomer.status)}`}
                    >
                      {selectedCustomer.status}
                    </span>

                  </div>

                  <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

                    {[
                      {
                        label: 'Phone Number',
                        value: selectedCustomer.phone || 'Not provided',
                        icon: Phone
                      },
                      {
                        label: 'Email Address',
                        value: selectedCustomer.email,
                        icon: Mail
                      },
                      {
                        label: 'Total Orders',
                        value: getCustomerOrders(selectedCustomer._id).length,
                        icon: Package
                      },
                      {
                        label: 'Location',
                        value: selectedCustomer.address || 'Not provided',
                        icon: MapPin
                      }
                    ].map(item => {
                      const Icon = item.icon

                      return (
                        <div
                          key={item.label}
                          className="rounded-2xl bg-slate-50 p-5 transition duration-300 hover:bg-green-50"
                        >
                          <Icon size={21} className="mb-3 text-green-600" />

                          <p className="text-xs text-slate-400">
                            {item.label}
                          </p>

                          <p className="mt-1 break-words text-sm font-bold text-slate-800">
                            {item.value}
                          </p>
                        </div>
                      )
                    })}

                  </div>
                </div>
              </div>

              {/* Customer Order History */}
              <div className="mt-7 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">

                <h3 className="text-xl font-bold text-slate-900">
                  Order History
                </h3>

                {ordersLoading ? (
                  <p className="py-10 text-center text-slate-500">
                    Loading order history...
                  </p>
                ) : ordersError ? (
                  <p className="py-10 text-center text-red-600">
                    {ordersError}
                  </p>
                ) : getCustomerOrders(selectedCustomer._id).length === 0 ? (
                  <div className="py-10 text-center">
                    <Package size={32} className="mx-auto mb-3 text-slate-300" />

                    <p className="font-semibold text-slate-600">
                      No order history available
                    </p>

                    <p className="mt-1 text-sm text-slate-400">
                      Order records will appear here when they are added.
                    </p>
                  </div>
                ) : (
                  <div className="mt-5 overflow-x-auto">
                    <table className="w-full min-w-[550px] text-left">

                      <thead>
                        <tr className="border-b bg-slate-50 text-xs uppercase text-slate-400">
                          <th className="p-4">Order ID</th>
                          <th className="p-4">Amount</th>
                          <th className="p-4">Status</th>
                          <th className="p-4">Date</th>
                        </tr>
                      </thead>

                      <tbody>
                        {getCustomerOrders(selectedCustomer._id).map(order => (
                          <tr key={order._id} className="border-b">

                            <td className="p-4 font-semibold">
                              {order.orderNumber}
                            </td>

                            <td className="p-4">
                              ₹{order.totalAmount}
                            </td>

                            <td className="p-4">
                              <span
                                className={`rounded-full px-3 py-1.5 text-xs font-bold ${getOrderStatusStyle(order.status)}`}
                              >
                                {order.status}
                              </span>
                            </td>

                            <td className="p-4 text-sm text-slate-500">
                              {new Date(order.orderDate).toLocaleDateString()}
                            </td>

                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

              </div>
            </div>

          ) : activeSection === 'Orders' ? (

            /* Orders Management */
            <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm md:p-7">

              <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-900">
                  Orders Management
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  View and filter your restaurant orders.
                </p>
              </div>
              {/* Date Filter */}
              <div className="mb-6 flex flex-wrap items-center gap-3">
                <label
                  htmlFor="orderDateFilter"
                  className="text-sm font-semibold text-slate-600"
                >
                  Filter by date:
                </label>

                <input
                  id="orderDateFilter"
                  type="date"
                  value={orderDateFilter}
                  onChange={e => setOrderDateFilter(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm outline-none focus:border-green-500"
                />

                {orderDateFilter && (
                  <button
                    onClick={() => setOrderDateFilter('')}
                    className="text-sm font-semibold text-green-700"
                  >
                    Clear date
                  </button>
                )}
              </div>
              {/* Order Filters */}
              <div className="mb-6 flex flex-wrap gap-2">

                {['All', 'Pending', 'Delivered', 'Cancelled'].map(status => (
                  <button
                    key={status}
                    onClick={() => setOrderFilter(status)}
                    className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                      orderFilter === status
                        ? 'bg-green-600 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-green-50 hover:text-green-700'
                    }`}
                  >
                    {status}
                    <span className="ml-2">
                      {status === 'All'
                        ? orders.length
                        : orders.filter(order => order.status === status).length}
                    </span>
                  </button>
                ))}

              </div>

              {/* Orders Table */}
              {ordersLoading ? (
                <p className="py-12 text-center text-slate-500">
                  Loading orders from database...
                </p>
              ) : ordersError ? (
                <div className="rounded-xl bg-red-50 p-5 text-center text-red-600">
                  {ordersError}
                </div>
              ) : filteredOrders.length === 0 ? (
                <div className="py-12 text-center">
                  <Package size={36} className="mx-auto mb-3 text-slate-300" />

                  <p className="font-semibold text-slate-600">
                    {orders.length === 0
                      ? 'No orders found'
                      : `No ${orderFilter.toLowerCase()} orders found`}
                  </p>

                  <p className="mt-1 text-sm text-slate-400">
                    Orders will appear here when they are added.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">

                  <table className="w-full min-w-[650px] text-left">

                    <thead>
                      <tr className="border-b bg-slate-50 text-xs uppercase tracking-wider text-slate-400">
                        <th className="p-4">Order ID</th>
                        <th className="p-4">Customer</th>
                        <th className="p-4">Amount</th>
                        <th className="p-4">Status</th>
                        <th className="p-4">Date</th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredOrders.map(order => (
                        <tr key={order._id} className="border-b transition hover:bg-green-50/50">

                          <td className="p-4 font-semibold text-slate-800">
                            {order.orderNumber}
                          </td>

                          <td className="p-4">
                            {order.customer?.name || 'Unknown'}
                          </td>

                          <td className="p-4 font-semibold">
                            ₹{order.totalAmount}
                          </td>

                          <td className="p-4">
                            <span
                              className={`rounded-full px-3 py-1.5 text-xs font-bold ${getOrderStatusStyle(order.status)}`}
                            >
                              {order.status}
                            </span>
                          </td>

                          <td className="p-4 text-sm text-slate-500">
                            {new Date(order.orderDate).toLocaleDateString()}
                          </td>

                        </tr>
                      ))}
                    </tbody>

                  </table>
                </div>
              )}

            </div>

          ) : (

            /* Dashboard Overview */
            <div className="animate-[fadeIn_0.5s_ease-out]">

              {/* Welcome Banner */}
              <div className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-green-700 via-green-600 to-emerald-500 p-7 text-white shadow-xl shadow-green-100 md:p-9">

                <div className="relative z-10 max-w-lg">
                  <p className="mb-2 text-sm font-medium text-green-100">
                    FOODDASH RESTAURANT WORKSPACE
                  </p>

                  <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
                    Good morning, Admin!
                  </h2>

                  <p className="mt-3 text-sm leading-6 text-green-50 md:text-base">
                    Here's what's happening with your restaurant today. Let's make it a great day!
                  </p>
                </div>

                <div className="absolute -right-8 -top-12 h-64 w-64 rounded-full border-[35px] border-white/10" />

                <div className="absolute -bottom-24 right-32 h-48 w-48 rounded-full bg-white/10" />

                <Utensils className="absolute bottom-7 right-8 h-24 w-24 rotate-12 text-white/20 md:right-20" />

              </div>

              {/* Statistics */}
              <div className="mb-9 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

                {stats.map(stat => {
                  const Icon = stat.icon

                  return (
                    <div
                      key={stat.title}
                      className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-slate-200/60"
                    >

                      <div className="flex items-center justify-between">

                        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${stat.bg} ${stat.color} transition-transform duration-300 group-hover:scale-110`}>
                          <Icon size={23} />
                        </div>

                        <span className="text-xs font-semibold text-slate-500">
                          {stat.change}
                        </span>

                      </div>

                      <p className="mt-5 text-sm font-medium text-slate-400">
                        {stat.title}
                      </p>

                      <h3 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900">
                        {stat.value}
                      </h3>

                    </div>
                  )
                })}

              </div>

              {/* Customer Management */}
              <div
                id="customers"
                className="scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-5 shadow-sm md:p-7"
              >

                <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

                  <div>
                    <h3 className="text-xl font-extrabold text-slate-900">
                      Customer Management
                    </h3>

                    <p className="mt-1 text-sm text-slate-400">
                      View, search and manage your customers.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">

                    <div className="rounded-xl bg-green-50 px-4 py-2 text-sm font-semibold text-green-700">
                      {filteredCustomers.length} Customers
                    </div>

                    <button
                      onClick={() => {
                        setShowForm(!showForm)
                        setFormMessage('')
                      }}
                      className="flex items-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
                    >
                      <UserPlus size={18} />
                      Add Customer
                    </button>

                  </div>
                </div>

                {/* Add Customer Form */}
                {showForm && (
                  <form
                    onSubmit={handleAddCustomer}
                    className="mb-6 rounded-2xl border border-green-100 bg-green-50/50 p-5"
                  >

                    <h4 className="mb-4 text-lg font-bold text-slate-800">
                      Add New Customer
                    </h4>

                    <div className="grid gap-4 sm:grid-cols-2">

                      <input
                        required
                        placeholder="Customer Name"
                        value={newCustomer.name}
                        onChange={e =>
                          setNewCustomer({
                            ...newCustomer,
                            name: e.target.value
                          })
                        }
                        className="rounded-xl border border-slate-200 bg-white p-3 outline-none focus:border-green-500"
                      />

                      <input
                        required
                        type="email"
                        placeholder="Email Address"
                        value={newCustomer.email}
                        onChange={e =>
                          setNewCustomer({
                            ...newCustomer,
                            email: e.target.value
                          })
                        }
                        className="rounded-xl border border-slate-200 bg-white p-3 outline-none focus:border-green-500"
                      />

                      <input
                        placeholder="Phone Number"
                        value={newCustomer.phone}
                        onChange={e =>
                          setNewCustomer({
                            ...newCustomer,
                            phone: e.target.value
                          })
                        }
                        className="rounded-xl border border-slate-200 bg-white p-3 outline-none focus:border-green-500"
                      />

                      <input
                        placeholder="Address"
                        value={newCustomer.address}
                        onChange={e =>
                          setNewCustomer({
                            ...newCustomer,
                            address: e.target.value
                          })
                        }
                        className="rounded-xl border border-slate-200 bg-white p-3 outline-none focus:border-green-500"
                      />

                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-3">

                      <button
                        type="submit"
                        disabled={saving}
                        className="rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                      >
                        {saving ? 'Saving...' : 'Save Customer'}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setShowForm(false)
                          setFormMessage('')
                        }}
                        className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-100"
                      >
                        Cancel
                      </button>

                      {formMessage && (
                        <p className="text-sm font-medium text-green-700">
                          {formMessage}
                        </p>
                      )}

                    </div>
                  </form>
                )}

                {/* Search */}
                <div className="mb-6 flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 transition-all duration-200 focus-within:border-green-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-green-50">

                  <Search size={20} className="text-slate-400" />

                  <input
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="Search customers by name, email or phone..."
                    className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                  />

                  {search && (
                    <button
                      onClick={() => setSearch('')}
                      className="text-xs font-semibold text-green-700 hover:text-green-900"
                    >
                      Clear
                    </button>
                  )}

                </div>

                {/* Customer Filters */}
                <div className="mb-6 flex gap-2 overflow-x-auto pb-2">

                  {['All', 'Active', 'Inactive'].map(tab => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`whitespace-nowrap rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                        activeTab === tab
                          ? 'bg-green-600 text-white shadow-md shadow-green-100'
                          : 'bg-slate-50 text-slate-500 hover:bg-green-50 hover:text-green-700'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}

                </div>

                {/* Customer Table */}
                <div className="overflow-x-auto">

                  {loading ? (
                    <div className="py-12 text-center text-sm font-medium text-slate-500">
                      Loading customers from database...
                    </div>
                  ) : error ? (
                    <div className="rounded-xl bg-red-50 p-5 text-center text-sm text-red-600">
                      {error}
                    </div>
                  ) : (
                    <table className="w-full min-w-[700px] text-left">

                      <thead>
                        <tr className="border-b border-slate-100 bg-slate-50 text-xs uppercase tracking-wider text-slate-400">
                          <th className="rounded-l-xl p-4">Customer</th>
                          <th className="p-4">Phone</th>
                          <th className="p-4">Orders</th>
                          <th className="p-4">Last Order</th>
                          <th className="p-4">Status</th>
                          <th className="rounded-r-xl p-4 text-right">Action</th>
                        </tr>
                      </thead>

                      <tbody>

                        {filteredCustomers.map(customer => (
                          <tr
                            key={customer._id}
                            className="border-b border-slate-50 transition-all duration-200 hover:bg-green-50/50"
                          >

                            <td className="p-4">
                              <div className="flex items-center gap-3">

                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 font-bold text-green-700">
                                  {customer.name?.charAt(0) || 'C'}
                                </div>

                                <div>
                                  <p className="font-bold text-slate-800">
                                    {customer.name}
                                  </p>

                                  <p className="text-xs text-slate-400">
                                    {customer.email}
                                  </p>
                                </div>

                              </div>
                            </td>

                            <td className="p-4 text-sm text-slate-500">
                              {customer.phone || 'Not provided'}
                            </td>

                            <td className="p-4">
                              <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-bold text-slate-700">
                                {getCustomerOrders(customer._id).length}
                              </span>
                            </td>
                            <td className="p-4 text-sm text-slate-500">
  {getLatestCustomerOrder(customer._id)
    ? new Date(getLatestCustomerOrder(customer._id).orderDate).toLocaleDateString()
    : 'No orders'}
</td>

                            <td className="p-4">
                              <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${getStatusStyle(customer.status)}`}>
                                {customer.status}
                              </span>
                            </td>

                            <td className="p-4 text-right">
                              <div className="flex justify-end gap-2">

                                <button
                                  onClick={() => setSelectedCustomer(customer)}
                                  className="inline-flex items-center gap-1 rounded-xl bg-green-50 px-3 py-2 text-xs font-bold text-green-700 hover:bg-green-600 hover:text-white"
                                >
                                  View Details
                                  <ChevronRight size={15} />
                                </button>

                                <button
                                  onClick={() => handleEditCustomer(customer)}
                                  className="rounded-xl bg-blue-50 px-3 py-2 text-xs font-bold text-blue-600 hover:bg-blue-600 hover:text-white"
                                >
                                  Edit
                                </button>

                                <button
                                  onClick={() => handleDeleteCustomer(customer._id)}
                                  className="rounded-xl bg-red-50 px-3 py-2 text-xs font-bold text-red-600 hover:bg-red-600 hover:text-white"
                                >
                                  Delete
                                </button>

                              </div>
                            </td>

                          </tr>
                        ))}

                        {filteredCustomers.length === 0 && (
                          <tr>
                            <td colSpan="6" className="p-12 text-center">

                              <Search size={30} className="mx-auto mb-3 text-slate-300" />

                              <p className="font-semibold text-slate-600">
                                No customers found
                              </p>

                              <p className="mt-1 text-sm text-slate-400">
                                Add customers to your database or try another search.
                              </p>

                            </td>
                          </tr>
                        )}

                      </tbody>
                    </table>
                  )}

                </div>
              </div>

              {/* Footer */}
              <footer className="pt-4 text-center text-xs text-slate-400">
                © 2026 FoodDash. Restaurant Management Dashboard.
              </footer>

            </div>
          )}

        </section>
      </main>
    </div>
  )
}

function App() {
  const isLoggedIn = !!localStorage.getItem('token')

  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={
            isLoggedIn
              ? <Dashboard />
              : <Navigate to="/login" />
          }
        />

        <Route
          path="/login"
          element={
            isLoggedIn
              ? <Navigate to="/" />
              : <Login />
          }
        />

        <Route
          path="/signup"
          element={
            isLoggedIn
              ? <Navigate to="/" />
              : <Signup />
          }
        />

      </Routes>
    </BrowserRouter>
  )
}

export default App
