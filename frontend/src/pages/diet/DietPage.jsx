import { useQuery, gql } from '@apollo/client';
import { Link } from 'react-router-dom';
import { CakeIcon } from '@heroicons/react/24/outline';

const GET_ALL_DIET_PROGRAMS = gql`
  query GetAllDietPrograms {
    getAllDietPrograms {
      id
      nama
      deskripsi
      tujuan
      targetKalori
      targetProtein
      targetKarbohidrat
      targetLemak
      durasi
    }
  }
`;

function DietPage() {
  const { loading, error, data } = useQuery(GET_ALL_DIET_PROGRAMS);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Program Diet</h1>
          <p className="text-gray-600 mt-2">Pilih program diet yang sesuai dengan tujuan Anda</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {data?.getAllDietPrograms?.map((program) => (
          <Link
            key={program.id}
            to={`/diet/${program.id}`}
            className="card hover:shadow-xl transition-all hover:-translate-y-1 border-2 border-transparent hover:border-green-500"
          >
            <div className="text-center mb-4">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full mb-3">
                <CakeIcon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-1">
                {program.nama}
              </h3>
              <span className="inline-block px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                {program.tujuan}
              </span>
            </div>

            <div className="text-center mb-4 p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border border-green-200">
              <p className="text-3xl font-bold text-green-600">
                {program.targetKalori}
              </p>
              <p className="text-sm text-gray-600">kalori/hari</p>
            </div>

            <p className="text-gray-600 text-xs mb-4 line-clamp-2 text-center">
              {program.deskripsi}
            </p>

            <div className="grid grid-cols-3 gap-2 text-xs mb-4">
              <div className="bg-blue-50 p-2 rounded text-center">
                <p className="text-blue-600 font-bold">{program.targetProtein}g</p>
                <p className="text-gray-600">Protein</p>
              </div>
              <div className="bg-yellow-50 p-2 rounded text-center">
                <p className="text-yellow-600 font-bold">{program.targetKarbohidrat}g</p>
                <p className="text-gray-600">Karbo</p>
              </div>
              <div className="bg-orange-50 p-2 rounded text-center">
                <p className="text-orange-600 font-bold">{program.targetLemak}g</p>
                <p className="text-gray-600">Lemak</p>
              </div>
            </div>

            <div className="text-center text-sm text-gray-500">
              Durasi: {program.durasi} minggu
            </div>
          </Link>
        ))}
      </div>

      {(!data?.getAllDietPrograms || data.getAllDietPrograms.length === 0) && (
        <div className="text-center py-12">
          <CakeIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-600">Belum ada program diet tersedia</p>
        </div>
      )}
    </div>
  );
}

export default DietPage;
