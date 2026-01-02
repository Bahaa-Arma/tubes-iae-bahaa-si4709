import { useQuery, gql } from '@apollo/client';
import { Link } from 'react-router-dom';
import { FireIcon } from '@heroicons/react/24/outline';

const GET_ALL_PROGRAMS = gql`
  query GetAllPrograms {
    getAllPrograms {
      id
      namaProgram
      deskripsi
      tingkatKesulitan
      durasi
      targetOtot
    }
  }
`;

function WorkoutPage() {
  const { loading, error, data } = useQuery(GET_ALL_PROGRAMS);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Program Workout</h1>
          <p className="text-gray-600 mt-2">Pilih program latihan yang sesuai untuk Anda</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data?.getAllPrograms?.map((program) => (
          <Link
            key={program.id}
            to={`/workout/${program.id}`}
            className="card hover:shadow-xl transition-all hover:-translate-y-1 border-2 border-transparent hover:border-orange-500"
          >
            <div className="h-40 bg-gradient-to-br from-orange-400 to-red-500 rounded-lg mb-4 flex flex-col items-center justify-center text-white">
              <FireIcon className="w-16 h-16 mb-2 opacity-90" />
              <span className="text-sm font-medium uppercase">{program.tingkatKesulitan}</span>
            </div>

            <h3 className="text-xl font-bold text-gray-800 mb-2">
              {program.namaProgram}
            </h3>

            <p className="text-gray-600 text-sm mb-4 line-clamp-2">
              {program.deskripsi}
            </p>

            <div className="flex items-center justify-between mb-3">
              <span className="px-3 py-1 bg-orange-100 text-orange-800 text-xs font-medium rounded-full">
                {program.tingkatKesulitan}
              </span>
              <span className="text-sm text-gray-600 font-medium">
                {program.durasi} hari
              </span>
            </div>

            {program.targetOtot && program.targetOtot.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {program.targetOtot.slice(0, 3).map((otot, idx) => (
                  <span key={idx} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                    {otot}
                  </span>
                ))}
                {program.targetOtot.length > 3 && (
                  <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                    +{program.targetOtot.length - 3}
                  </span>
                )}
              </div>
            )}
          </Link>
        ))}
      </div>

      {(!data?.getAllPrograms || data.getAllPrograms.length === 0) && (
        <div className="text-center py-12">
          <FireIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-600">Belum ada program workout tersedia</p>
        </div>
      )}
    </div>
  );
}

export default WorkoutPage;
