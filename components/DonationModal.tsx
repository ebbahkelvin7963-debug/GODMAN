import React from 'react';

interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DonationModal: React.FC<DonationModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-slate-900 rounded-2xl shadow-2xl max-w-md w-full overflow-hidden border border-bread-gold/30">
        <div className="bg-gradient-to-r from-bread-gold to-yellow-700 p-6 text-black relative">
          <h2 className="text-2xl font-serif font-bold">Support at Will</h2>
          <p className="text-black/80 text-sm mt-1 font-medium">Support BIBLEBREAD ministry</p>
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-black/60 hover:text-black text-2xl font-bold"
          >
            &times;
          </button>
        </div>
        
        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          {/* USD Section */}
          <div className="bg-black/30 p-4 rounded-xl border border-white/10">
            <h3 className="text-bread-gold font-bold text-lg mb-3 flex items-center">
              <span className="bg-green-900/50 text-green-400 border border-green-800 p-1 rounded mr-2 text-xs">USD</span> 
              International / Dollar
            </h3>
            <div className="space-y-2 text-sm text-gray-300">
              <div className="grid grid-cols-3 gap-2">
                <span className="font-semibold text-gray-500">Bank Name:</span>
                <span className="col-span-2 text-white">Lead Bank</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <span className="font-semibold text-gray-500">Account Name:</span>
                <span className="col-span-2 text-white">Kelvin Ebbah</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <span className="font-semibold text-gray-500">Account No:</span>
                <span className="col-span-2 font-mono select-all text-white">216546035915</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <span className="font-semibold text-gray-500">Routing No:</span>
                <span className="col-span-2 font-mono select-all text-white">101019644</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <span className="font-semibold text-gray-500">Type:</span>
                <span className="col-span-2 text-white">Personal Checking</span>
              </div>
               <div className="grid grid-cols-3 gap-2">
                <span className="font-semibold text-gray-500">Address:</span>
                <span className="col-span-2 text-xs text-gray-400">9450 Southwest Gemini Drive, Beaverton, OR, 97008, USA</span>
              </div>
            </div>
          </div>

          {/* Naira Section */}
          <div className="bg-black/30 p-4 rounded-xl border border-white/10">
            <h3 className="text-bread-gold font-bold text-lg mb-3 flex items-center">
              <span className="bg-green-900/50 text-green-400 border border-green-800 p-1 rounded mr-2 text-xs">NGN</span> 
              Nigeria / Naira
            </h3>
            <div className="space-y-2 text-sm text-gray-300">
              <div className="grid grid-cols-3 gap-2">
                <span className="font-semibold text-gray-500">Bank:</span>
                <span className="col-span-2 text-white">OPay</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <span className="font-semibold text-gray-500">Account Name:</span>
                <span className="col-span-2 text-white">Kelvin Ebbah</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <span className="font-semibold text-gray-500">Account No:</span>
                <span className="col-span-2 font-mono select-all text-white">8147168382</span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-white/10 bg-black/20 text-center">
          <p className="text-xs text-gray-500 italic">"God loves a cheerful giver." - 2 Corinthians 9:7</p>
        </div>
      </div>
    </div>
  );
};

export default DonationModal;