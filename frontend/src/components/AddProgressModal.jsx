import { useState } from 'react';
import { useMutation, gql } from '@apollo/client';
import { XMarkIcon } from '@heroicons/react/24/outline';

const CREATE_PROGRESS = gql`
  mutation CreateProgres(
    $userId: Int!
    $tanggal: String
    $beratBadan: Float
    $tinggiBadan: Float
    $bodyFat: Float
    $lingkarPinggang: Float
    $lingkarDada: Float
    $lingkarLengan: Float
    $lingkarPaha: Float
    $catatan: String
  ) {
    createProgres(
      userId: $userId
      tanggal: $tanggal
      beratBadan: $beratBadan
      tinggiBadan: $tinggiBadan
      bodyFat: $bodyFat
      lingkarPinggang: $lingkarPinggang
      lingkarDada: $lingkarDada
      lingkarLengan: $lingkarLengan
      lingkarPaha: $lingkarPaha
      catatan: $catatan
    ) {
      id
      beratBadan
      bmi
      tanggal
    }
  }
`;

function AddProgressModal({ isOpen, onClose, userId, refetch }) {
  const [formData, setFormData] = useState({
    tanggal: new Date().toISOString().split('T')[0],
    beratBadan: '',
    bodyFat: '',
    catatan: ''
  });

  const [createProgress, { loading }] = useMutation(CREATE_PROGRESS, {
    onCompleted: () => {
      alert('Progress berhasil ditambahkan!');
      refetch();
      onClose();
      setFormData({
        tanggal: new Date().toISOString().split('T')[0],
        beratBadan: '',
        bodyFat: '',
        catatan: ''
      });
    },
    onError: (error) => {
      alert(error.message);
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.beratBadan) {
      alert('Berat badan wajib diisi!');
      return;
    }
    createProgress({
      variables: {
        userId: parseInt(userId),
        tanggal: formData.tanggal,
        beratBadan: parseFloat(formData.beratBadan),
        bodyFat: formData.bodyFat ? parseFloat(formData.bodyFat) : null,
        catatan: formData.catatan || null
      }
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Tambah Progress</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <XMarkIcon className="w-6 h-6" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tanggal
              </label>
              <input
                type="date"
                value={formData.tanggal}
                onChange={(e) => setFormData({ ...formData, tanggal: e.target.value })}
                className="input-field"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Berat Badan (kg) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                step="0.1"
                value={formData.beratBadan}
                onChange={(e) => setFormData({ ...formData, beratBadan: e.target.value })}
                className="input-field"
                placeholder="Contoh: 70.5"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Body Fat (%) <span className="text-gray-400 text-xs">(Opsional)</span>
              </label>
              <input
                type="number"
                step="0.1"
                value={formData.bodyFat}
                onChange={(e) => setFormData({ ...formData, bodyFat: e.target.value })}
                className="input-field"
                placeholder="Contoh: 18.5"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Catatan
              </label>
              <textarea
                value={formData.catatan}
                onChange={(e) => setFormData({ ...formData, catatan: e.target.value })}
                className="input-field"
                rows="3"
                placeholder="Catatan progress hari ini..."
              />
            </div>

            <div className="flex space-x-3 pt-4">
              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary flex-1"
              >
                {loading ? 'Menyimpan...' : 'Simpan Progress'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="btn btn-secondary"
              >
                Batal
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddProgressModal;
