import React, { useState, useEffect } from 'react';
import { 
  Database, 
  Users, 
  Search, 
  Trash2, 
  Edit3, 
  PlusCircle, 
  CheckCircle2, 
  ChevronRight,
  Code2,
  Terminal,
  Filter,
  UserCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const STEPS = [
  { id: 1, title: 'Initialize DB', description: 'Create "contact" database and "contactlist" collection.', command: 'use contact\ndb.createCollection("contactlist")' },
  { id: 2, title: 'Insert Data', description: 'Populate the list with initial contacts.', command: 'db.contactlist.insertMany([...])' },
  { id: 3, title: 'Query All', description: 'Display the full contact list.', command: 'db.contactlist.find().pretty()' },
  { id: 4, title: 'Age Filter', description: 'Show contacts with age > 18.', command: 'db.contactlist.find({ age: { $gt: 18 } })' },
  { id: 5, title: 'Complex Query', description: 'Filter age > 18 AND name contains "ah".', command: 'db.contactlist.find({ age: { $gt: 18 }, firstName: /ah/i })' },
  { id: 6, title: 'Update Record', description: 'Change Seif to Anis.', command: 'db.contactlist.updateOne({ firstName: "Seif" }, { $set: { firstName: "Anis" } })' },
  { id: 7, title: 'Delete Young', description: 'Remove contacts aged under 5.', command: 'db.contactlist.deleteMany({ age: { $lt: 5 } })' },
  { id: 8, title: 'Final State', description: 'Final view of the cleaned contact list.', command: 'db.contactlist.find().pretty()' },
];

const INITIAL_DATA = [
  { id: '1', lastName: 'Ben', firstName: 'Moris', email: 'ben@gmail.com', age: 26 },
  { id: '2', lastName: 'Kefi', firstName: 'Seif', email: 'kefi@gmail.com', age: 15 },
  { id: '3', lastName: 'Emilie', firstName: 'brouge', email: 'emilie.b@gmail.com', age: 40 },
  { id: '4', lastName: 'Alex', firstName: 'brown', age: 4 },
  { id: '5', lastName: 'Denzel', firstName: 'Washington', age: 3 },
];

export default function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [data, setData] = useState([]);
  const [filter, setFilter] = useState('none'); // none, age>18, age>18&ah

  const executeStep = (stepIdx) => {
    setCurrentStep(stepIdx);
    
    switch (stepIdx) {
      case 0: // Init
        setData([]);
        setFilter('none');
        break;
      case 1: // Insert
        setData(INITIAL_DATA);
        setFilter('none');
        break;
      case 2: // Query All
        setFilter('none');
        break;
      case 3: // Age Filter
        setFilter('age>18');
        break;
      case 4: // Complex Query
        setFilter('age>18&ah');
        break;
      case 5: // Update
        setData(prev => prev.map(item => 
          (item.lastName === 'Kefi' && item.firstName === 'Seif') 
          ? { ...item, firstName: 'Anis' } 
          : item
        ));
        setFilter('none');
        break;
      case 6: // Delete
        setData(prev => prev.filter(item => item.age >= 5));
        setFilter('none');
        break;
      case 7: // Final
        setFilter('none');
        break;
      default:
        break;
    }
  };

  const filteredData = data.filter(item => {
    if (filter === 'age>18') return item.age > 18;
    if (filter === 'age>18&ah') return item.age > 18 && (item.firstName.toLowerCase().includes('ah') || item.lastName.toLowerCase().includes('ah'));
    return true;
  });

  return (
    <div className="min-h-screen p-8 flex flex-col gap-8">
      {/* Header */}
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-2">
            Contact<span className="text-indigo-500">Sphere</span>
          </h1>
          <p className="text-slate-400">MongoDB CRUD Operations Checkpoint</p>
        </div>
        <div className="flex gap-4">
          <div className="glass px-4 py-2 flex items-center gap-2">
            <Database size={18} className="text-indigo-400" />
            <span className="text-sm font-medium">DB: contact</span>
          </div>
          <div className="glass px-4 py-2 flex items-center gap-2">
            <Users size={18} className="text-indigo-400" />
            <span className="text-sm font-medium">Collection: contactlist</span>
          </div>
        </div>
      </header>

      <main className="grid grid-cols-12 gap-8 flex-1">
        {/* Step List */}
        <div className="col-span-3 flex flex-col gap-4">
          <h2 className="text-lg font-semibold flex items-center gap-2 mb-2">
            <CheckCircle2 size={20} className="text-indigo-400" />
            Execution Steps
          </h2>
          <div className="flex flex-col gap-2">
            {STEPS.map((step, idx) => (
              <motion.div
                key={step.id}
                whileHover={{ x: 4 }}
                onClick={() => executeStep(idx)}
                className={`glass p-4 cursor-pointer transition-all border-l-4 ${
                  currentStep === idx 
                  ? 'border-indigo-500 bg-indigo-500/10' 
                  : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <div className="flex justify-between items-start mb-1">
                  <span className="text-xs font-bold text-indigo-400">STEP {step.id}</span>
                  {currentStep > idx && <CheckCircle2 size={14} className="text-emerald-500" />}
                </div>
                <h3 className="font-semibold text-sm">{step.title}</h3>
                <p className="text-xs text-slate-400 mt-1">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Live Dashboard */}
        <div className="col-span-9 flex flex-col gap-6">
          <div className="glass p-6 flex-1 flex flex-col gap-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Database size={200} />
            </div>
            
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Users size={24} className="text-indigo-400" />
                Live Collection View
              </h2>
              <div className="flex gap-2">
                {filter !== 'none' && (
                  <span className="badge badge-success flex items-center gap-1">
                    <Filter size={12} /> Filtered: {filter}
                  </span>
                )}
                <span className="badge">Total Docs: {filteredData.length}</span>
              </div>
            </div>

            <div className="flex-1 overflow-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/10 text-slate-400 text-sm">
                    <th className="pb-4 font-medium">ID (ObjectId)</th>
                    <th className="pb-4 font-medium">First Name</th>
                    <th className="pb-4 font-medium">Last Name</th>
                    <th className="pb-4 font-medium">Email</th>
                    <th className="pb-4 font-medium">Age</th>
                    <th className="pb-4 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  <AnimatePresence mode='popLayout'>
                    {filteredData.length > 0 ? filteredData.map((contact) => (
                      <motion.tr 
                        key={contact.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="border-b border-white/5 group hover:bg-white/5"
                      >
                        <td className="py-4 font-mono text-indigo-300 text-xs">
                          {Math.random().toString(16).substring(2, 14)}...
                        </td>
                        <td className="py-4 font-semibold">{contact.firstName}</td>
                        <td className="py-4 font-medium">{contact.lastName}</td>
                        <td className="py-4 text-slate-400">{contact.email || 'N/A'}</td>
                        <td className="py-4">
                          <span className={`px-2 py-1 rounded text-xs font-bold ${contact.age > 18 ? 'bg-indigo-500/20 text-indigo-300' : 'bg-amber-500/20 text-amber-300'}`}>
                            {contact.age}
                          </span>
                        </td>
                        <td className="py-4">
                          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button className="p-1 hover:text-indigo-400"><Edit3 size={14} /></button>
                            <button className="p-1 hover:text-rose-400"><Trash2 size={14} /></button>
                          </div>
                        </td>
                      </motion.tr>
                    )) : (
                      <tr key="empty">
                        <td colSpan="6" className="py-20 text-center text-slate-500">
                          <PlusCircle size={48} className="mx-auto mb-4 opacity-20" />
                          <p>Collection is empty. Execute "Insert Data" step.</p>
                        </td>
                      </tr>
                    )}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
          </div>

          {/* Console / Code */}
          <div className="glass p-4 bg-black/40 border-indigo-500/30">
            <div className="flex items-center justify-between mb-3 px-2">
              <div className="flex items-center gap-2 text-indigo-400">
                <Terminal size={16} />
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400">MongoDB Syntax</span>
              </div>
              <Code2 size={16} className="text-slate-600" />
            </div>
            <pre className="p-4 rounded-lg bg-black/60 text-indigo-300 text-xs font-mono overflow-x-auto border border-white/5">
              <code>{STEPS[currentStep].command}</code>
            </pre>
          </div>
        </div>
      </main>

      <footer className="text-center text-slate-600 text-xs py-4 border-t border-white/5">
        &copy; 2026 MongoDB Checkpoint Dashboard • Premium Coding Assistant
      </footer>
    </div>
  );
}
