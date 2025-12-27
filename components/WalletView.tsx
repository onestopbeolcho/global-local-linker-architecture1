
import React, { useState } from 'react';
import { Wallet, ArrowUpRight, ArrowDownRight, Download, CheckCircle, Clock, ShieldCheck, Landmark, Plus } from 'lucide-react';
import { WalletTransaction } from '../types';

export const WalletView: React.FC = () => {
  const [transactions] = useState<WalletTransaction[]>([
    { id: 'tx1', type: 'REWARD', amount: 25.0, status: 'SUCCESS', timestamp: '2025-05-12 14:20', description: 'Palermo Soho Hidden Gem Mission' },
    { id: 'tx2', type: 'TIP', amount: 5.0, status: 'SUCCESS', timestamp: '2025-05-12 10:15', description: 'Great Steak Advice Tip' },
    { id: 'tx3', type: 'WITHDRAWAL', amount: -200.0, status: 'SUCCESS', timestamp: '2025-05-10 09:00', description: 'Stripe Connect Payout' },
    { id: 'tx4', type: 'REWARD', amount: 15.0, status: 'PENDING', timestamp: '2025-05-12 16:45', description: 'Live Crowd Status Mission' },
  ]);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
      
      {/* Asset Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-gradient-to-br from-indigo-600 to-purple-700 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-10 opacity-10"><Wallet size={180} /></div>
          <div className="relative z-10">
             <div className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-200 mb-2">Total Redeemable Assets</div>
             <div className="text-6xl font-black italic tracking-tighter">$1,242.00</div>
             <div className="mt-8 flex gap-4">
                <button className="px-10 py-5 bg-white text-indigo-900 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:scale-105 transition-all">
                  Withdraw to Bank
                </button>
                <button className="px-6 py-5 bg-white/10 backdrop-blur-md rounded-2xl font-black text-xs uppercase tracking-widest border border-white/20 hover:bg-white/20 transition-all">
                  Transactions
                </button>
             </div>
          </div>
        </div>

        <div className="bg-[#16191F] p-10 rounded-[3rem] border border-white/5 flex flex-col justify-between">
           <div>
              <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Payout Health</div>
              <div className="flex items-center gap-3 text-emerald-500 mb-6">
                 <ShieldCheck size={28} />
                 <div>
                    <div className="text-sm font-black italic uppercase">Verified Status</div>
                    <div className="text-[10px] text-slate-500">Stripe Account Linked</div>
                 </div>
              </div>
           </div>
           <div className="space-y-4">
              <div className="flex justify-between items-end">
                 <div className="text-[10px] font-bold text-slate-500 uppercase">Weekly Growth</div>
                 <div className="text-lg font-black text-emerald-500">+12.4%</div>
              </div>
              <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                 <div className="h-full bg-emerald-500 w-[72%]" />
              </div>
           </div>
        </div>
      </div>

      {/* Transactions List */}
      <div className="bg-[#16191F] rounded-[3rem] overflow-hidden border border-white/5 shadow-2xl">
        <div className="p-8 border-b border-white/5 flex justify-between items-center">
           <h3 className="text-white font-black text-sm uppercase italic tracking-widest">History Log</h3>
           <button className="p-2 bg-white/5 rounded-xl text-slate-500 hover:text-white transition-all"><Download size={18} /></button>
        </div>
        <div className="divide-y divide-white/5">
           {transactions.map((tx) => (
             <div key={tx.id} className="p-8 flex items-center justify-between hover:bg-white/5 transition-all group">
                <div className="flex items-center gap-6">
                   <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${tx.amount > 0 ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>
                      {tx.amount > 0 ? <ArrowUpRight /> : <ArrowDownRight />}
                   </div>
                   <div>
                      <div className="text-lg font-black text-white italic group-hover:text-indigo-400 transition-colors">{tx.description}</div>
                      <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1 flex items-center gap-2">
                         {tx.timestamp} • {tx.status === 'SUCCESS' ? <span className="text-emerald-500 flex items-center gap-1"><CheckCircle size={10} /> Verified</span> : <span className="text-amber-500 flex items-center gap-1"><Clock size={10} /> Pending</span>}
                      </div>
                   </div>
                </div>
                <div className={`text-2xl font-black italic ${tx.amount > 0 ? 'text-emerald-500' : 'text-slate-200'}`}>
                   {tx.amount > 0 ? '+' : ''}${Math.abs(tx.amount).toFixed(2)}
                </div>
             </div>
           ))}
        </div>
      </div>

      {/* Platform Info */}
      <div className="bg-indigo-600/10 border border-indigo-500/20 p-8 rounded-[3rem] flex items-center gap-8">
         <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg"><Landmark size={32} /></div>
         <div>
            <h4 className="text-xl font-black text-white italic uppercase tracking-tighter">Automatic Settlement Logic</h4>
            <p className="text-sm text-slate-400 leading-relaxed font-medium mt-1">
              플랫폼은 마스터의 지속 가능한 활동을 위해 10%의 운영 수수료를 제외한 전액을 실시간으로 정산합니다. 
              $200 이상의 수익은 언제든 Stripe를 통해 지정한 계좌로 즉시 출금 가능합니다.
            </p>
         </div>
      </div>
    </div>
  );
};
