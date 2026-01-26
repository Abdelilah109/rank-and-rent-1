import Head from "next/head";
import { useState, useEffect } from "react";
import { useRouter } from 'next/router';

export default function AdminABDashboard() {
  const router = useRouter();
  const [tests, setTests] = useState([]);
  const [selectedTest, setSelectedTest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // Check authentication
    const auth = localStorage.getItem('admin_authenticated');
    if (auth !== 'true') {
      router.push('/admin');
      return;
    }
    
    fetchTests();
    const interval = setInterval(fetchTests, 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchTests = async () => {
    try {
      console.log('Fetching A/B tests...');
      const response = await fetch('/api/admin-ab-dashboard', {
        headers: {
          'X-Admin-Password': 'plomberie2026'
        }
      });
      
      console.log('Response status:', response.status);
      console.log('Response headers:', response.headers);
      
      if (response.status === 401) {
        setError('Unauthorized - Please login again');
        setLoading(false);
        // Clear authentication and redirect to login
        localStorage.removeItem('admin_authenticated');
        window.location.href = '/admin';
        return;
      }
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Response error:', errorText);
        setError(`Server error: ${response.status}`);
        setLoading(false);
        return;
      }
      
      const data = await response.json();
      console.log('A/B Tests data:', data);
      setTests(data.tests || []);
      setError('');
      setLoading(false);
    } catch (error) {
      console.error('Error fetching tests:', error);
      setError('Connection failed. Please check your internet connection and try again.');
      setLoading(false);
    }
  };

  const fetchTestDetails = async (testId) => {
    try {
      const response = await fetch(`/api/admin-ab-dashboard?testId=${testId}`, {
        headers: {
          'X-Admin-Password': 'plomberie2026'
        }
      });
      const data = await response.json();
      setSelectedTest(data);
    } catch (error) {
      console.error('Error fetching test details:', error);
    }
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleString('fr-FR');
  };

  const getCTRColor = (ctr) => {
    if (ctr >= 5) return 'text-green-600';
    if (ctr >= 3) return 'text-yellow-600';
    return 'text-red-600';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement des tests A/B...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600">{error}</p>
          <button 
            onClick={fetchTests}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Réessayer
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>Admin A/B Testing Dashboard | Plomberie Casablanca</title>
        <meta name="description" content="Tableau de bord admin des tests A/B" />
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">🧪 Admin A/B Testing Dashboard</h1>
            <p className="mt-2 text-gray-600">
              Optimisation automatique des titres en français et arabe
            </p>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-2xl font-bold text-blue-600">{tests.length}</div>
              <div className="text-sm text-gray-600">Tests Actifs</div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-2xl font-bold text-green-600">
                {tests.filter(t => t.hasWinner).length}
              </div>
              <div className="text-sm text-gray-600">Gagnants Trouvés</div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-2xl font-bold text-purple-600">
                {tests.reduce((sum, t) => sum + t.totalImpressions, 0).toLocaleString()}
              </div>
              <div className="text-sm text-gray-600">Total Impressions</div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-2xl font-bold text-orange-600">
                {Math.round(tests.reduce((sum, t) => sum + (t.totalImpressions > 0 ? (t.totalClicks || 0) / t.totalImpressions * 100 : 0), 0) / tests.length * 100) / 100}%
              </div>
              <div className="text-sm text-gray-600">CTR Moyen</div>
            </div>
          </div>

          {/* Tests List */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Tests en Cours</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Ville
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Démarré
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Impressions
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Statut
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {tests.map((test) => (
                    <tr key={test.testId} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{test.targetCity}</div>
                        <div className="text-sm text-gray-500">{test.citySlug}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {formatDate(test.startTime)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {test.totalImpressions.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {test.hasWinner ? (
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                            Gagnant trouvé
                          </span>
                        ) : (
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                            En cours
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button
                          onClick={() => fetchTestDetails(test.testId)}
                          className="text-blue-600 hover:text-blue-900"
                        >
                          Voir détails
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Test Details Modal */}
          {selectedTest && (
            <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
              <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-lg bg-white">
                <div className="mt-3">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">
                      Détails du Test - {selectedTest.targetCity}
                    </h3>
                    <button
                      onClick={() => setSelectedTest(null)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="mb-6">
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <div className="text-sm text-gray-600">Total Impressions</div>
                        <div className="text-xl font-bold">{selectedTest.totalImpressions.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Total Clicks</div>
                        <div className="text-xl font-bold">{selectedTest.totalClicks}</div>
                      </div>
                    </div>

                    {selectedTest.winner && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                        <div className="text-sm font-semibold text-green-800">🏆 Gagnant Actuel</div>
                        <div className="text-lg font-bold text-green-900">{selectedTest.winner.text}</div>
                        <div className="text-sm text-green-700">
                          CTR: {selectedTest.winner.ctr}% ({selectedTest.winner.clicks} clicks / {selectedTest.winner.impressions} impressions)
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-900">Performance des Variantes</h4>
                    {selectedTest.results.map((result) => (
                      <div
                        key={result.index}
                        className={`border rounded-lg p-3 ${result.isWinner ? 'border-green-500 bg-green-50' : 'border-gray-200'}`}
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className={`text-sm ${result.isWinner ? 'font-semibold text-green-900' : 'text-gray-900'}`}>
                              {result.text}
                            </div>
                            <div className="text-xs text-gray-500 mt-1">
                              Variante #{result.index} {result.isWinner && '🏆'}
                            </div>
                          </div>
                          <div className="text-right ml-4">
                            <div className={`px-2 py-1 rounded text-sm font-semibold ${getCTRColor(result.ctr)}`}>
                              {result.ctr}%
                            </div>
                            <div className="text-xs text-gray-500">
                              {result.clicks} / {result.impressions}
                            </div>
                          </div>
                        </div>
                        {/* Progress bar */}
                        <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                          <div
                            className={`h-2 rounded-full ${result.isWinner ? 'bg-green-500' : 'bg-blue-500'}`}
                            style={{ width: `${Math.min(result.ctr * 10, 100)}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
