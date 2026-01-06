import React, { useState } from 'react';
import { Meal } from '../types';
import { Button } from './ui/Button';
import { ArrowLeft, MapPin, Clock, CreditCard, ShoppingBag } from 'lucide-react';

interface Props {
  meal: Meal;
  onPay: () => void;
  onBack: () => void;
}

export const ScreenCart: React.FC<Props> = ({ meal, onPay, onBack }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePay = () => {
    setIsProcessing(true);
    setTimeout(() => {
        onPay();
    }, 2000);
  };

  const itemTotal = meal.price;
  const deliveryFee = 35;
  const taxes = Math.round(meal.price * 0.05);
  const toPay = itemTotal + deliveryFee + taxes;

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="px-5 pt-6 pb-4 bg-white shadow-sm flex items-center gap-4 z-10">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
          <ArrowLeft size={24} className="text-gray-700" />
        </button>
        <div>
            <h2 className="text-lg font-bold text-gray-800">Cart</h2>
            <p className="text-xs text-gray-500">{meal.restaurant}</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 no-scrollbar">
        {/* Delivery Address */}
        <div className="bg-white p-4 rounded-xl shadow-sm mb-4">
             <div className="flex items-start gap-3">
                <div className="bg-gray-100 p-2 rounded-lg">
                    <MapPin size={20} className="text-[#FC8019]" />
                </div>
                <div>
                    <h3 className="font-bold text-gray-800 text-sm">Delivery to Home</h3>
                    <p className="text-xs text-gray-500 mt-1">80 Feet Rd, Koramangala 4th Block...</p>
                    <div className="flex items-center gap-1 mt-2 text-xs font-semibold text-gray-700">
                        <Clock size={12} />
                        <span>{meal.eta} mins</span>
                    </div>
                </div>
             </div>
        </div>

        {/* Item Summary */}
        <div className="bg-white p-4 rounded-xl shadow-sm mb-4">
            <div className="flex gap-3 mb-4">
                 {meal.isVeg ? <span className="text-green-600 text-xs mt-1">🟢</span> : <span className="text-red-600 text-xs mt-1">🔴</span>}
                 <div className="flex-1">
                     <h3 className="text-sm font-semibold text-gray-800">{meal.name}</h3>
                     <p className="text-xs text-gray-500">₹{meal.price}</p>
                 </div>
                 <div className="bg-white border border-gray-200 px-3 py-1 rounded-md text-green-600 font-bold text-xs shadow-sm">
                    1
                 </div>
                 <span className="text-sm font-semibold text-gray-800">₹{meal.price}</span>
            </div>
            <div className="border-t border-dashed border-gray-200 pt-3">
                 <input type="text" placeholder="Any suggestions? e.g. Don't send cutlery" className="w-full text-xs bg-gray-50 p-3 rounded-lg focus:outline-none" />
            </div>
        </div>

        {/* Bill Details */}
        <div className="bg-white p-4 rounded-xl shadow-sm mb-24">
            <h3 className="font-bold text-gray-800 text-sm mb-3">Bill Details</h3>
            <div className="space-y-2">
                <div className="flex justify-between text-xs text-gray-600">
                    <span>Item Total</span>
                    <span>₹{itemTotal}</span>
                </div>
                <div className="flex justify-between text-xs text-gray-600">
                    <span>Delivery Fee</span>
                    <span>₹{deliveryFee}</span>
                </div>
                <div className="flex justify-between text-xs text-gray-600">
                    <span>Taxes and Charges</span>
                    <span>₹{taxes}</span>
                </div>
                <div className="border-t border-gray-200 my-2"></div>
                <div className="flex justify-between text-sm font-bold text-gray-900">
                    <span>To Pay</span>
                    <span>₹{toPay}</span>
                </div>
            </div>
        </div>
      </div>

      {/* Payment Footer */}
      <div className="bg-white border-t border-gray-100 p-4 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
        <div className="flex justify-between items-center mb-4">
             <div className="flex items-center gap-2">
                 <div className="bg-orange-50 p-1.5 rounded text-[#FC8019]">
                     <CreditCard size={16} />
                 </div>
                 <div className="flex flex-col">
                     <span className="text-[10px] font-bold text-gray-500 uppercase">Payment Method</span>
                     <span className="text-xs font-bold text-gray-800">Google Pay</span>
                 </div>
             </div>
             <button className="text-[#FC8019] text-xs font-bold">CHANGE</button>
        </div>
        <Button 
            onClick={handlePay} 
            fullWidth 
            className="flex justify-between items-center px-6"
            disabled={isProcessing}
        >
             <div className="flex flex-col items-start">
                 <span className="text-[10px] font-medium opacity-80">TOTAL</span>
                 <span className="text-lg leading-none">₹{toPay}</span>
             </div>
             <div className="flex items-center gap-2">
                 {isProcessing ? 'Processing...' : 'Proceed to Pay'}
                 {!isProcessing && <ShoppingBag size={18} />}
             </div>
        </Button>
      </div>
    </div>
  );
};