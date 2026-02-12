
import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Factory, Product, Lead } from '../types';
import { Plus, Trash2, Edit, Save, LogOut, Download } from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const [session, setSession] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'factories' | 'products' | 'leads'>('leads');
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => setSession(session));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session) {
      fetchData();
    }
  }, [session, activeTab]);

  const fetchData = async () => {
    setLoading(true);
    let query;
    if (activeTab === 'factories') query = supabase.from('factories').select('*');
    else if (activeTab === 'products') query = supabase.from('products').select('*, factory:factories(name)');
    else query = supabase.from('leads').select('*').order('created_at', { ascending: false });

    const { data: fetchedData } = await query;
    if (fetchedData) setData(fetchedData);
    setLoading(false);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithPassword({
      email: loginEmail,
      password: loginPassword,
    });
    if (error) alert(error.message);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const exportLeadsCSV = () => {
    if (activeTab !== 'leads') return;
    const headers = ['Name', 'WhatsApp', 'Email', 'Product', 'Qty', 'Budget', 'Message', 'Date'];
    const rows = data.map(l => [
      l.name, l.whatsapp, l.email || '', l.product_id || '', l.quantity || '', l.budget || '', l.message.replace(/,/g, ' '), l.created_at
    ]);
    const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].map(e => e.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "panwei_leads.csv");
    document.body.appendChild(link);
    link.click();
  };

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 p-4">
        <form onSubmit={handleLogin} className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md">
          <h2 className="text-2xl font-bold mb-6 text-center">PANWEI Admin Portal</h2>
          <div className="space-y-4">
            <input
              type="email"
              placeholder="Admin Email"
              className="w-full p-3 border rounded-xl"
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full p-3 border rounded-xl"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
            />
            <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold">Login</button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-6">
          <h2 className="text-xl font-black text-yellow-400">ADMIN CM</h2>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          {(['leads', 'factories', 'products'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`w-full text-left px-4 py-3 rounded-xl capitalize transition-colors ${activeTab === tab ? 'bg-blue-600 text-white font-bold' : 'text-slate-400 hover:text-white'}`}
            >
              {tab}
            </button>
          ))}
        </nav>
        <div className="p-6">
          <button onClick={handleLogout} className="flex items-center gap-2 text-slate-400 hover:text-red-400 text-sm">
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Content Area */}
      <main className="flex-1 p-8">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold capitalize">{activeTab} Management</h1>
          <div className="flex gap-4">
            {activeTab === 'leads' && (
              <button onClick={exportLeadsCSV} className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg font-bold">
                <Download className="w-4 h-4" /> Export CSV
              </button>
            )}
            {activeTab !== 'leads' && (
              <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-bold">
                <Plus className="w-4 h-4" /> Add New
              </button>
            )}
          </div>
        </header>

        {loading ? (
          <div>Loading data...</div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 border-b">
                <tr>
                  {activeTab === 'leads' ? (
                    <>
                      <th className="px-6 py-4">Name</th>
                      <th className="px-6 py-4">WhatsApp</th>
                      <th className="px-6 py-4">Date</th>
                      <th className="px-6 py-4">Message</th>
                    </>
                  ) : activeTab === 'factories' ? (
                    <>
                      <th className="px-6 py-4">Name</th>
                      <th className="px-6 py-4">Location</th>
                      <th className="px-6 py-4">Verified</th>
                      <th className="px-6 py-4">Actions</th>
                    </>
                  ) : (
                    <>
                      <th className="px-6 py-4">Name</th>
                      <th className="px-6 py-4">Factory</th>
                      <th className="px-6 py-4">Price</th>
                      <th className="px-6 py-4">Actions</th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y">
                {data.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50">
                    {activeTab === 'leads' ? (
                      <>
                        <td className="px-6 py-4 font-bold">{item.name}</td>
                        <td className="px-6 py-4">{item.whatsapp}</td>
                        <td className="px-6 py-4 text-slate-500">{new Date(item.created_at).toLocaleDateString()}</td>
                        <td className="px-6 py-4 truncate max-w-xs">{item.message}</td>
                      </>
                    ) : (
                      <>
                        <td className="px-6 py-4 font-bold">{item.name}</td>
                        <td className="px-6 py-4">{item.city || item.factory?.name}</td>
                        <td className="px-6 py-4">{item.verified ? '✅' : '❌'}</td>
                        <td className="px-6 py-4 flex gap-2">
                           <button className="p-1 hover:text-blue-600"><Edit className="w-4 h-4" /></button>
                           <button className="p-1 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
