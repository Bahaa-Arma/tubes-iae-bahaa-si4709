import { useState, useEffect } from 'react';
import axios from 'axios';
import { CheckCircleIcon, XMarkIcon } from '@heroicons/react/24/solid';
import { useAuthStore } from '../../store/authStore';

function SubscriptionPage() {
  const { user } = useAuthStore();
  const [paketList, setPaketList] = useState([]);
  const [currentSubscription, setCurrentSubscription] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPaket, setSelectedPaket] = useState(null);

  useEffect(() => {
    fetchPaket();
    fetchCurrentSubscription();
  }, []);

  const fetchPaket = async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_SUBSCRIPTION_SERVICE || 'http://localhost:3006/api'}/paket`
      );
      if (response.data.sukses) {
        setPaketList(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching paket:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCurrentSubscription = async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_SUBSCRIPTION_SERVICE || 'http://localhost:3006/api'}/langganan/user/${user?.id}`,
        { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
      );
      if (response.data.sukses && response.data.data.length > 0) {
        setCurrentSubscription(response.data.data[0]);
      }
    } catch (error) {
      console.error('Error fetching subscription:', error);
    }
  };

  const handleSubscribe = (paket) => {
    setSelectedPaket(paket);
    setShowPaymentModal(true);
  };

  const handlePayment = async (paymentMethod) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_SUBSCRIPTION_SERVICE || 'http://localhost:3006/api'}/langganan`,
        {
          userId: parseInt(user?.id),
          paketId: selectedPaket.id,
          metodePembayaran: paymentMethod,
          status: 'aktif'
        },
        { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
      );
      
      if (response.data.sukses) {
        alert('Pembayaran berhasil! Membership Anda sudah aktif.');
        setShowPaymentModal(false);
        fetchCurrentSubscription();
      }
    } catch (error) {
      alert(error.response?.data?.pesan || 'Gagal memproses pembayaran');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Paket Membership</h1>
        <p className="text-gray-600 mt-2">Pilih paket yang sesuai dengan kebutuhan Anda</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {paketList.map((paket) => (
          <div key={paket.id} className="card hover:shadow-lg transition-shadow border-2 border-transparent hover:border-primary-500">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-gray-800">{paket.namaPaket}</h3>
              <p className="text-gray-600 mt-2">{paket.deskripsi}</p>
            </div>

            <div className="text-center mb-6">
              <p className="text-5xl font-bold text-primary-600">
                Rp {parseInt(paket.harga).toLocaleString('id-ID')}
              </p>
              <p className="text-gray-600 mt-2">untuk {paket.durasi} hari</p>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-start">
                <CheckCircleIcon className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700">
                  Akses gym {paket.maksimalAksesPekan || 'Unlimited'}x per minggu
                </span>
              </div>
              
              {paket.termasukTrainer && (
                <div className="flex items-start">
                  <CheckCircleIcon className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700">
                    Termasuk Personal Trainer
                  </span>
                </div>
              )}

              <div className="flex items-start">
                <CheckCircleIcon className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700">
                  Akses semua program workout
                </span>
              </div>

              <div className="flex items-start">
                <CheckCircleIcon className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700">
                  Program diet & nutrisi
                </span>
              </div>

              <div className="flex items-start">
                <CheckCircleIcon className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700">
                  Progress tracking
                </span>
              </div>
            </div>

            <button 
              onClick={() => handleSubscribe(paket)}
              className="w-full btn-primary py-3"
              disabled={currentSubscription?.status === 'aktif'}
            >
              {currentSubscription?.status === 'aktif' ? 'Sudah Berlangganan' : 'Pilih Paket'}
            </button>
          </div>
        ))}
      </div>

      {currentSubscription && (
        <div className="mt-12 card bg-gradient-to-br from-primary-500 to-primary-700 text-white">
          <h2 className="text-2xl font-bold mb-4">Membership Aktif</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-primary-100 text-sm">Paket</p>
              <p className="text-2xl font-bold">{currentSubscription.paket?.namaPaket}</p>
            </div>
            <div>
              <p className="text-primary-100 text-sm">Tanggal Mulai</p>
              <p className="text-xl">{new Date(currentSubscription.tanggalMulai).toLocaleDateString('id-ID')}</p>
            </div>
            <div>
              <p className="text-primary-100 text-sm">Tanggal Berakhir</p>
              <p className="text-xl">{new Date(currentSubscription.tanggalBerakhir).toLocaleDateString('id-ID')}</p>
            </div>
          </div>
        </div>
      )}

      {showPaymentModal && (
        <PaymentModal
          paket={selectedPaket}
          onClose={() => setShowPaymentModal(false)}
          onConfirm={handlePayment}
        />
      )}
    </div>
  );
}

function PaymentModal({ paket, onClose, onConfirm }) {
  const [selectedMethod, setSelectedMethod] = useState('');

  const paymentMethods = [
    { id: 'transfer_bank', name: 'Transfer Bank', icon: '🏦' },
    { id: 'e_wallet', name: 'E-Wallet (GoPay/OVO/Dana)', icon: '💳' },
    { id: 'qris', name: 'QRIS', icon: '📱' },
    { id: 'credit_card', name: 'Kartu Kredit/Debit', icon: '💳' }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-gray-800">Konfirmasi Pembayaran</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">Paket yang dipilih</p>
          <p className="text-xl font-bold text-gray-800">{paket.namaPaket}</p>
          <p className="text-2xl font-bold text-primary-600 mt-2">
            Rp {parseInt(paket.harga).toLocaleString('id-ID')}
          </p>
        </div>

        <div className="mb-6">
          <p className="text-sm font-medium text-gray-700 mb-3">Pilih Metode Pembayaran</p>
          <div className="space-y-2">
            {paymentMethods.map(method => (
              <button
                key={method.id}
                onClick={() => setSelectedMethod(method.id)}
                className={`w-full p-4 border-2 rounded-lg flex items-center space-x-3 transition-colors ${
                  selectedMethod === method.id 
                    ? 'border-primary-500 bg-primary-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <span className="text-2xl">{method.icon}</span>
                <span className="font-medium text-gray-800">{method.name}</span>
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => onConfirm(selectedMethod)}
          disabled={!selectedMethod}
          className="w-full btn-primary py-3 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Bayar Sekarang
        </button>
      </div>
    </div>
  );
}

export default SubscriptionPage;
