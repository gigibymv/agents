import React, { useState } from 'react';

const Dashboard = () => {
  const [balance, setBalance] = useState(1240.50);
  const [spent, setSpent] = useState(450.25);
  const [remaining, setRemaining] = useState(790.25);

  return (
    <div className='min-h-screen p-6'>
      <header className='mb-8 flex justify-between items-center'>
        <h1 className='text-4xl font-bold text-retro-teal'>Frugal</h1>
        <div className='bg-retro-mustard text-white px-4 py-2 rounded-full font-bold shadow-md'>
          Feb 2026 - Week 3
        </div>
      </header>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-8'>
        <div className='bg-white border-4 border-gray-800 rounded-3xl p-6 shadow-xl transform rotate-1 hover:rotate-0 transition-transform'>
          <h2 className='text-gray-500 uppercase font-black text-sm tracking-widest mb-2'>Total Budget</h2>
          <p className='text-5xl font-black text-gray-800 grand-total'>${balance.toFixed(2)}</p>
        </div>
        <div className='bg-white border-4 border-gray-800 rounded-3xl p-6 shadow-xl transform -rotate-1 hover:rotate-0 transition-transform'>
          <h2 className='text-gray-500 uppercase font-black text-sm tracking-widest mb-2'>Spent So Far</h2>
          <p className='text-5xl font-black text-retro-pink'>${spent.toFixed(2)}</p>
        </div>
        <div className='bg-white border-4 border-gray-800 rounded-3xl p-6 shadow-xl transform rotate-2 hover:rotate-0 transition-transform'>
          <h2 className='text-gray-500 uppercase font-black text-sm tracking-widest mb-2'>Remaining</h2>
          <p className='text-5xl font-black text-retro-teal'>${remaining.toFixed(2)}</p>
        </div>
      </div>

      <main className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
        <section className='bg-white border-4 border-gray-800 rounded-3xl p-8 shadow-2xl'>
          <h3 className='text-2xl font-black mb-6 border-b-4 border-retro-teal inline-block pb-1'>Live Transactions</h3>
          <ul className='space-y-4'>
            {[
              { id: 1, merchant: 'Whole Foods', amount: 42.50, cat: 'Groceries', type: 'main' },
              { id: 2, merchant: 'Starbucks', amount: 5.75, cat: 'Leisure', type: 'leisure' },
              { id: 3, merchant: 'Gas Station', amount: 55.00, cat: 'Transport', type: 'main' }
            ].map(tx => (
              <li key={tx.id} className='flex justify-between items-center p-4 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-300'>
                <div>
                  <p className='font-bold text-lg'>{tx.merchant}</p>
                  <span className='text-xs bg-gray-200 px-2 py-0.5 rounded uppercase'>{tx.cat}</span>
                </div>
                <p className={'text-xl font-black ' + (tx.type === 'leisure' ? 'text-retro-pink' : 'text-gray-800')}>
                  -${tx.amount.toFixed(2)}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className='flex flex-col gap-6'>
            <div className='bg-retro-teal border-4 border-gray-800 rounded-3xl p-8 shadow-2xl text-white'>
                <h3 className='text-2xl font-black mb-4'>Quick Add</h3>
                <div className='flex gap-2'>
                    <input 
                        type='text' 
                        placeholder='What did you buy? e.g. Amazon 12.99' 
                        className='w-full p-4 rounded-2xl text-gray-800 focus:outline-none focus:ring-4 focus:ring-retro-mustard'
                    />
                    <button className='bg-retro-mustard px-6 py-4 rounded-2xl font-black shadow-lg hover:translate-y-1 active:translate-y-2 transition-all'>
                        ADD
                    </button>
                </div>
            </div>
            
            <div className='bg-white border-4 border-gray-800 rounded-3xl p-8 shadow-2xl'>
                <h3 className='text-2xl font-black mb-6 border-b-4 border-retro-pink inline-block pb-1'>One-Off Events</h3>
                <div className='flex justify-between items-center p-4 bg-retro-pink/10 rounded-2xl border-4 border-retro-pink'>
                    <div>
                        <p className='font-black text-xl text-retro-pink uppercase tracking-tighter'>Miami Trip 🌴</p>
                        <p className='text-sm text-gray-500'>4 items logged</p>
                    </div>
                    <p className='text-3xl font-black text-retro-pink'>$340.00</p>
                </div>
            </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
