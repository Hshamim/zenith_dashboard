"use client";

import React, { useState, useMemo } from 'react';
import PageHeader from '@/components/PageHeader';
import { 
  Search, 
  Plus, 
  Mail, 
  Edit2,
  Trash2,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  AlertTriangle,
  Users,
  ArrowUpRight,
  MoreVertical
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Select from '@/components/ui/Select';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import HealthGauge from '@/components/HealthGauge';
import { calculateHealthScore } from '@/lib/health-engine';
import { 
  Table, 
  TableHeader, 
  TableBody, 
  TableRow, 
  TableHead, 
  TableCell 
} from '@/components/ui/Table';
import { motion, AnimatePresence } from 'framer-motion';

const customersData = [
  { id: 1, name: "Alice Johnson", email: "alice.j@example.com", phone: "+1 234-567-8901", status: "Active", joined: "2023-11-12", amount: "$12,430", lastLogin: "2024-03-18", usageScore: 92, supportTickets: 0 },
  { id: 2, name: "Bob Smith", email: "bob.smith@tech.co", phone: "+1 987-654-3210", status: "Inactive", joined: "2023-10-05", amount: "$8,210", lastLogin: "2024-02-15", usageScore: 45, supportTickets: 2 },
  { id: 3, name: "Charlie Davis", email: "charlie@davis.io", phone: "+1 555-012-3456", status: "Active", joined: "2024-01-20", amount: "$15,670", lastLogin: "2024-03-19", usageScore: 88, supportTickets: 4 },
  { id: 4, name: "Diana Prince", email: "diana@themyscira.gov", phone: "+1 777-888-9999", status: "Banned", joined: "2023-08-15", amount: "$2,300", lastLogin: "2023-09-01", usageScore: 12, supportTickets: 10 },
  { id: 5, name: "Ethan Hunt", email: "ethan@mission.org", phone: "+1 123-111-2222", status: "Active", joined: "2024-02-01", amount: "$22,100", lastLogin: "2024-03-19", usageScore: 98, supportTickets: 0 },
  { id: 6, name: "Fiona Gallagher", email: "fiona@gallagher.com", phone: "+1 444-555-6666", status: "Pending", joined: "2024-03-10", amount: "$4,500", lastLogin: "2024-03-11", usageScore: 65, supportTickets: 1 },
  { id: 7, name: "George Miller", email: "george@miller.tv", phone: "+1 222-333-4444", status: "Active", joined: "2023-12-25", amount: "$9,800", lastLogin: "2024-03-17", usageScore: 72, supportTickets: 1 },
  { id: 8, name: "Hannah Abbott", email: "hannah@hogwarts.uk", phone: "+44 7700-900321", status: "Active", joined: "2024-01-05", amount: "$6,250", lastLogin: "2024-03-16", usageScore: 84, supportTickets: 2 },
];

export default function CustomersPage() {
  const [customers, setCustomers] = useState(customersData);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<any>(null);
  const [customerToDelete, setCustomerToDelete] = useState<any>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    status: 'Active',
    amount: ''
  });

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const itemsPerPage = 6;

  React.useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Trigger loading and scroll to top on page change for a professional transition
  React.useEffect(() => {
    setIsLoading(true);
    // Smooth scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const timer = setTimeout(() => setIsLoading(false), 400);
    return () => clearTimeout(timer);
  }, [currentPage]);

  const filteredCustomers = useMemo(() => {
    return customers.filter(customer => {
      const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            customer.email.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = selectedStatus === "All" || customer.status === selectedStatus;
      return matchesSearch && matchesStatus;
    });
  }, [customers, searchTerm, selectedStatus]);

  // Stats calculation
  const stats = useMemo(() => {
    const activeCount = customers.filter(c => c.status === 'Active').length;
    const totalRevenue = customers.reduce((acc, c) => acc + parseInt(c.amount.replace(/[^0-9]/g, '')), 0);
    const riskCount = customers.filter(c => calculateHealthScore(c as any).score < 40).length;
    
    return {
      total: customers.length,
      active: activeCount,
      revenue: totalRevenue.toLocaleString(),
      risk: riskCount
    };
  }, [customers]);

  // Pagination Logic
  const totalItems = filteredCustomers.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const currentCustomers = filteredCustomers.slice(startIndex, endIndex);

  const handleOpenModal = (customer?: any) => {
    if (customer) {
      setEditingCustomer(customer);
      setFormData({
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        status: customer.status,
        amount: customer.amount
      });
    } else {
      setEditingCustomer(null);
      setFormData({
        name: '',
        email: '',
        phone: '',
        status: 'Active',
        amount: ''
      });
    }
    setIsModalOpen(true);
  };

  const handleSaveCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingCustomer) {
      setCustomers(customers.map(c => 
        c.id === editingCustomer.id ? { ...c, ...formData } : c
      ));
    } else {
      const newCustomer = {
        id: Math.max(...customers.map(c => c.id), 0) + 1,
        ...formData,
        joined: new Date().toISOString().split('T')[0],
        lastLogin: new Date().toISOString().split('T')[0],
        usageScore: 50,
        supportTickets: 0
      };
      setCustomers([newCustomer, ...customers]);
    }
    setIsModalOpen(false);
  };

  const handleDeleteClick = (customer: any) => {
    setCustomerToDelete(customer);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (customerToDelete) {
      setCustomers(customers.filter(c => c.id !== customerToDelete.id));
      if (currentCustomers.length === 1 && currentPage > 1) {
        setCurrentPage(currentPage - 1);
      }
      setIsDeleteModalOpen(false);
      setCustomerToDelete(null);
    }
  };

  return (
    <div className="w-full space-y-8 pb-16">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <PageHeader 
          title="Customer Network" 
          subtitle="Manage your customer relationships and track engagement history."
          breadcrumbs={["Zenith", "Main", "Customers"]} 
        />
        
        {/* Responsive KPI Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full lg:w-auto">
            <div className="flex items-center gap-3 px-3 sm:px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl">
                <Users className="h-4 w-4 text-slate-400 shrink-0" />
                <div className="min-w-0">
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Total</p>
                    <p className="text-sm font-black text-slate-900 dark:text-white leading-none truncate">{stats.total}</p>
                </div>
            </div>
            <div className="flex items-center gap-3 px-3 sm:px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl">
                <TrendingUp className="h-4 w-4 text-emerald-500 shrink-0" />
                <div className="min-w-0">
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Revenue</p>
                    <p className="text-sm font-black text-slate-900 dark:text-white leading-none truncate">${stats.revenue}</p>
                </div>
            </div>
            <div className="flex items-center gap-3 px-3 sm:px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl col-span-2 sm:col-span-1">
                <AlertTriangle className="h-4 w-4 text-rose-500 shrink-0" />
                <div className="min-w-0">
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Risk</p>
                    <p className="text-sm font-black text-slate-900 dark:text-white leading-none truncate">{stats.risk}</p>
                </div>
            </div>
        </div>
      </div>

      {/* Control Bar - Lighter */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input 
            type="text"
            placeholder="Search customers..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-10 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/10 focus:border-teal-500/50 transition-all text-slate-900 dark:text-white font-medium"
          />
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
          <Select 
            value={selectedStatus}
            onChange={(val) => {
              setSelectedStatus(val);
              setCurrentPage(1);
            }}
            options={[
              { value: "All", label: "All Status" },
              { value: "Active", label: "Active" },
              { value: "Inactive", label: "Inactive" },
              { value: "Banned", label: "Banned" },
            ]}
            className="min-w-[150px]"
          />
          <Button 
            onClick={() => handleOpenModal()}
            variant="solid"
            color="teal"
            size="sm"
            icon={Plus}
          >
            Add Customer
          </Button>
        </div>
      </div>

      {/* Data Table with Horizontal Scroll */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm"
      >
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50/50 dark:bg-slate-800/30">
              <TableHead className="min-w-[250px]">Customer</TableHead>
              <TableHead className="min-w-[120px]">Status</TableHead>
              <TableHead className="min-w-[150px] text-center">Health</TableHead>
              <TableHead className="min-w-[120px] text-right">Revenue</TableHead>
              <TableHead className="w-20"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: 6 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell>
                    <div className="flex items-center gap-3 animate-pulse">
                      <div className="h-10 w-10 bg-slate-100 dark:bg-slate-800 rounded-lg" />
                      <div className="space-y-1.5">
                        <div className="h-3 w-32 bg-slate-100 dark:bg-slate-800 rounded" />
                        <div className="h-2 w-48 bg-slate-50 dark:bg-slate-800/50 rounded" />
                      </div>
                    </div>
                  </TableCell>
                  <TableCell><div className="h-6 w-20 bg-slate-50 dark:bg-slate-800/50 rounded-full animate-pulse" /></TableCell>
                  <TableCell><div className="h-6 w-32 bg-slate-50 dark:bg-slate-800/50 rounded-full mx-auto animate-pulse" /></TableCell>
                  <TableCell><div className="h-4 w-16 bg-slate-50 dark:bg-slate-800/50 rounded ml-auto animate-pulse" /></TableCell>
                  <TableCell><div className="h-8 w-8 bg-slate-50 dark:bg-slate-800/50 rounded animate-pulse" /></TableCell>
                </TableRow>
              ))
            ) : (
              <AnimatePresence mode="popLayout">
                {currentCustomers.length > 0 ? currentCustomers.map((customer) => (
                  <TableRow key={customer.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-slate-50 dark:bg-slate-800 flex items-center justify-center border border-slate-100 dark:border-slate-700 shrink-0">
                          <span className="text-xs font-black text-slate-600 dark:text-slate-400">
                            {customer.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight truncate">{customer.name}</p>
                          <p className="text-[11px] font-medium text-slate-400 mt-0.5 truncate">{customer.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className={cn(
                          "h-2 w-2 rounded-full",
                          customer.status === 'Active' ? "bg-emerald-500" :
                          customer.status === 'Banned' ? "bg-rose-500" : "bg-slate-300"
                        )} />
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{customer.status}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex justify-center">
                        <HealthGauge score={calculateHealthScore(customer as any).score} variant="linear" size="sm" />
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <p className="text-sm font-black text-slate-900 dark:text-white tracking-widest">{customer.amount}</p>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 lg:opacity-40 transition-opacity">
                        <button 
                          onClick={() => handleOpenModal(customer)}
                          className="p-1.5 hover:bg-slate-100 dark:hover:bg-white/5 text-slate-400 hover:text-teal-600 rounded-md transition-colors"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => handleDeleteClick(customer)}
                          className="p-1.5 hover:bg-rose-50 dark:hover:bg-rose-500/10 text-slate-400 hover:text-rose-600 rounded-md transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow>
                    <TableCell colSpan={5} className="py-20 text-center text-slate-500 font-bold uppercase tracking-widest">
                      <Users className="h-10 w-10 text-slate-200 mx-auto mb-4" />
                      No customers found
                    </TableCell>
                  </TableRow>
                )}
              </AnimatePresence>
            )}
          </TableBody>
        </Table>
      </motion.div>

      {/* Pagination bar - Approved Lighter Style */}
      <div className="flex items-center justify-between px-2 pt-2">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
          Showing {totalItems > 0 ? startIndex + 1 : 0} — {endIndex} of {totalItems}
        </p>
        <div className="flex items-center gap-1.5">
          <button 
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
            className="h-9 w-9 flex items-center justify-center border border-slate-200 dark:border-slate-800 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-400 disabled:opacity-30 transition-all"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={cn(
                    "h-9 w-9 text-[11px] font-black rounded-md transition-all",
                    currentPage === page 
                    ? "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700" 
                    : "text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
                )}
            >
                {page}
            </button>
          ))}

          <button 
            disabled={currentPage === totalPages || totalPages === 0}
            onClick={() => setCurrentPage(currentPage + 1)}
            className="h-9 w-9 flex items-center justify-center border border-slate-200 dark:border-slate-800 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-400 disabled:opacity-30 transition-all"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={editingCustomer ? "Edit Customer" : "Add New Customer"}
        className="max-w-xl"
      >
        <form onSubmit={handleSaveCustomer} className="space-y-5 pt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Full Name</label>
              <input 
                required
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500/50 transition-all"
                placeholder="Ex: Alice Johnson"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Email Address</label>
              <input 
                required
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-md text-sm font-bold focus:outline-none"
                placeholder="alice@example.com"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Phone</label>
              <input 
                required
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-md text-sm font-bold focus:outline-none"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Amount</label>
              <input 
                required
                type="text"
                value={formData.amount}
                onChange={(e) => {
                    let val = e.target.value.replace(/[^0-9]/g, '');
                    if (val) val = Number(val).toLocaleString();
                    setFormData({...formData, amount: val ? `$${val}` : ''})
                }}
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-bold focus:outline-none"
                placeholder="$0,000"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</label>
            <Select 
              value={formData.status}
              onChange={(val) => setFormData({...formData, status: val})}
              options={[
                { value: "Active", label: "Active" },
                { value: "Inactive", label: "Inactive" },
                { value: "Banned", label: "Banned" },
              ]}
              className="w-full"
            />
          </div>
          <div className="flex justify-end gap-3 pt-6 border-t border-slate-100 dark:border-slate-800 mt-6">
            <button 
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-5 py-2.5 text-sm font-bold text-slate-400 hover:text-slate-600 transition-colors"
            >
              Cancel
            </button>
            <Button 
              type="submit"
              variant="solid"
              color="teal"
              className="px-8 py-2.5 font-black uppercase tracking-widest"
            >
              {editingCustomer ? 'Save Changes' : 'Create Customer'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Delete Customer"
        className="max-w-md"
      >
        <div className="space-y-4 pt-4">
          <div className="p-4 bg-rose-50 dark:bg-rose-500/5 rounded-lg border border-rose-100 dark:border-rose-500/20 flex gap-4">
            <AlertTriangle className="h-6 w-6 text-rose-500 shrink-0" />
            <div>
              <p className="text-sm font-bold text-rose-900 dark:text-rose-400">Confirm Deletion</p>
              <p className="text-[12px] text-rose-600 dark:text-rose-500/80 mt-0.5">
                Delete <span className="font-bold underline">{customerToDelete?.name}</span>? This Cannot be undone.
              </p>
            </div>
          </div>
          
          <div className="flex justify-end gap-3 pt-4">
            <button 
              onClick={() => setIsDeleteModalOpen(false)}
              className="px-5 py-2 text-sm font-bold text-slate-500"
            >
              Cancel
            </button>
            <button 
              onClick={confirmDelete}
              className="px-6 py-2 bg-rose-500 hover:bg-rose-600 text-white rounded-md text-[12px] font-black uppercase tracking-widest shadow-lg shadow-rose-500/20 transition-all"
            >
              Delete
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
