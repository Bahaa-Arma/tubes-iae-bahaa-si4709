import { useParams } from 'react-router-dom';
import { useQuery, gql } from '@apollo/client';

const GET_PROGRAM_DETAIL = gql`
  query GetProgramById($id: ID!) {
    getProgramById(id: $id) {
      id
      namaProgram
      deskripsi
      tingkatKesulitan
      durasi
      targetOtot
      rutinitas {
        id
        hariKe
        namaRutinitas
        catatan
        daftarLatihan {
          id
          namaLatihan
          jenisLatihan
          targetOtot
          set
          repetisi
          durasi
          istirahat
          beban
          instruksi
          urutan
        }
      }
    }
  }
`;

function WorkoutDetailPage() {
  const { id } = useParams();
  const { loading, error, data } = useQuery(GET_PROGRAM_DETAIL, {
    variables: { id: parseInt(id) }
  });

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  const program = data?.getProgramById;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">{program?.namaProgram}</h1>
        <p className="text-gray-600 mt-2">{program?.deskripsi}</p>
        
        <div className="flex items-center space-x-4 mt-4">
          <span className="px-3 py-1 bg-orange-100 text-orange-800 text-sm font-medium rounded-full">
            {program?.tingkatKesulitan}
          </span>
          <span className="text-gray-600">{program?.durasi} hari</span>
        </div>
      </div>

      <div className="space-y-6">
        {program?.rutinitas?.map((rutinitas) => (
          <div key={rutinitas.id} className="card">
            <div className="mb-4">
              <h2 className="text-xl font-bold text-gray-800">
                Hari {rutinitas.hariKe} - {rutinitas.namaRutinitas}
              </h2>
              {rutinitas.catatan && (
                <p className="text-gray-600 mt-1">{rutinitas.catatan}</p>
              )}
            </div>

            <div className="space-y-4">
              {rutinitas.daftarLatihan?.map((latihan, index) => (
                <div key={latihan.id} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-bold text-gray-800">
                        {index + 1}. {latihan.namaLatihan}
                      </h3>
                      {latihan.targetOtot && (
                        <p className="text-sm text-gray-600 mt-1">
                          Target: {latihan.targetOtot}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-3">
                    {latihan.set && (
                      <div className="text-sm">
                        <span className="text-gray-600">Set:</span>
                        <span className="ml-2 font-medium">{latihan.set}</span>
                      </div>
                    )}
                    {latihan.repetisi && (
                      <div className="text-sm">
                        <span className="text-gray-600">Reps:</span>
                        <span className="ml-2 font-medium">{latihan.repetisi}</span>
                      </div>
                    )}
                    {latihan.beban && (
                      <div className="text-sm">
                        <span className="text-gray-600">Beban:</span>
                        <span className="ml-2 font-medium">{latihan.beban}</span>
                      </div>
                    )}
                    {latihan.istirahat && (
                      <div className="text-sm">
                        <span className="text-gray-600">Istirahat:</span>
                        <span className="ml-2 font-medium">{latihan.istirahat}s</span>
                      </div>
                    )}
                  </div>

                  {latihan.instruksi && (
                    <p className="text-sm text-gray-600 mt-3">
                      {latihan.instruksi}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WorkoutDetailPage;
