import React from 'react';
import clsx from 'clsx';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

const KPICard = ({ title, value, change, prefix = '', suffix = '', icon: Icon, trend }) => {
    const isPositive = trend === 'up';

    return (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <p className="text-sm font-medium text-slate-500">{title}</p>
                    <h3 className="text-2xl font-bold text-slate-900 mt-1">
                        {prefix}{value.toLocaleString()}{suffix}
                    </h3>
                </div>
                {Icon && (
                    <div className="p-2 bg-slate-100 rounded-lg text-slate-600">
                        <Icon size={20} />
                    </div>
                )}
            </div>

            {change && (
                <div className="flex items-center gap-1 text-sm">
                    <span
                        className={clsx(
                            'flex items-center font-medium',
                            isPositive ? 'text-emerald-600' : 'text-rose-600'
                        )}
                    >
                        {isPositive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                        {Math.abs(change)}%
                    </span>
                    <span className="text-slate-400">vs last period</span>
                </div>
            )}
        </div>
    );
};

export default KPICard;
