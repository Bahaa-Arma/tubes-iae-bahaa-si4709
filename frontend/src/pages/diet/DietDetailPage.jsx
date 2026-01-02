import { useParams } from 'react-router-dom';
import { useQuery, gql } from '@apollo/client';

const GET_DIET_DETAIL = gql`
  query GetDietProgramById($id: Int!) {
    getDietProgramById(id: $id) {
      id
      nama
      deskripsi
      tujuan
      targetKalori
      targetProtein
      targetKarbohidrat
      targetLemak
      durasi
      mealPlans {
        id
        hari
        namaMealPlan
        totalKalori
        makanan {
          id
          waktuMakan
          namaMakanan
          porsi
          kalori
          protein
          karbohidrat
          lemak
          serat
          catatan
        }
      }
    }
  }
`;

function DietDetailPage() {
  const { id } = useParams();
  const { loading, error, data } = useQuery(GET_DIET_DETAIL, {
    variables: { id: parseInt(id) }
  });

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  const program = data?.getDietProgramById;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">{program?.nama}</h1>
        <p className="text-gray-600 mt-2">{program?.deskripsi}</p>
        
        <div className="flex items-center space-x-4 mt-4">
          <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
            {program?.tujuan}
          </span>
          <span className="text-gray-600">{program?.durasi} minggu</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          <div className="card text-center">
            <p className="text-gray-600 text-sm">Target Kalori</p>
            <p className="text-2xl font-bold text-gray-800">{program?.targetKalori}</p>
            <p className="text-xs text-gray-500">kcal/hari</p>
          </div>
          <div className="card text-center">
            <p className="text-gray-600 text-sm">Protein</p>
            <p className="text-2xl font-bold text-gray-800">{program?.targetProtein}</p>
            <p className="text-xs text-gray-500">gram/hari</p>
          </div>
          <div className="card text-center">
            <p className="text-gray-600 text-sm">Karbohidrat</p>
            <p className="text-2xl font-bold text-gray-800">{program?.targetKarbohidrat}</p>
            <p className="text-xs text-gray-500">gram/hari</p>
          </div>
          <div className="card text-center">
            <p className="text-gray-600 text-sm">Lemak</p>
            <p className="text-2xl font-bold text-gray-800">{program?.targetLemak}</p>
            <p className="text-xs text-gray-500">gram/hari</p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {program?.mealPlans?.map((mealPlan) => (
          <div key={mealPlan.id} className="card">
            <div className="mb-4">
              <h2 className="text-xl font-bold text-gray-800">
                Hari {mealPlan.hari} - {mealPlan.namaMealPlan}
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Total: {mealPlan.totalKalori} kalori
              </p>
            </div>

            <div className="space-y-4">
              {mealPlan.makanan?.map((makanan) => (
                <div key={makanan.id} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded">
                        {makanan.waktuMakan}
                      </span>
                      <h3 className="font-bold text-gray-800 mt-2">
                        {makanan.namaMakanan}
                      </h3>
                      {makanan.porsi && (
                        <p className="text-sm text-gray-600 mt-1">
                          Porsi: {makanan.porsi}
                        </p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-800">{makanan.kalori} kcal</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-3">
                    <div className="text-sm">
                      <span className="text-gray-600">Protein:</span>
                      <span className="ml-2 font-medium">{makanan.protein}g</span>
                    </div>
                    <div className="text-sm">
                      <span className="text-gray-600">Karbo:</span>
                      <span className="ml-2 font-medium">{makanan.karbohidrat}g</span>
                    </div>
                    <div className="text-sm">
                      <span className="text-gray-600">Lemak:</span>
                      <span className="ml-2 font-medium">{makanan.lemak}g</span>
                    </div>
                    {makanan.serat && (
                      <div className="text-sm">
                        <span className="text-gray-600">Serat:</span>
                        <span className="ml-2 font-medium">{makanan.serat}g</span>
                      </div>
                    )}
                  </div>

                  {makanan.catatan && (
                    <p className="text-sm text-gray-600 mt-3 italic">
                      {makanan.catatan}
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

export default DietDetailPage;
