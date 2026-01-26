import Head from "next/head";
import { useState, useEffect } from "react";
import { useRouter } from 'next/router';

export default function AdminAnalytics() {
  const router = useRouter();
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedCity, setSelectedCity] = useState('all');
  const [error, setError] = useState('');

  useEffect(() => {
    // Check authentication
    const auth = localStorage.getItem('admin_authenticated');
    if (auth !== 'true') {
      router.push('/admin');
      return;
    }
    
    fetchAnalytics();
    const interval = setInterval(fetchAnalytics, 60000); // Refresh every minute
    return () => clearInterval(interval);
  }, [selectedCity]);

  const fetchAnalytics = async () => {
    try {
      const url = selectedCity === 'all' 
        ? '/api/admin-analytics'
        : `/api/admin-analytics?citySlug=${selectedCity}`;
      
      console.log('Fetching analytics from:', url);
      
      const response = await fetch(url, {
        headers: {
          'X-Admin-Password': 'plomberie2026'
        }
      });
      
      console.log('Analytics response status:', response.status);
      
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
        console.error('Analytics response error:', errorText);
        setError(`Server error: ${response.status}`);
        setLoading(false);
        return;
      }
      
      const data = await response.json();
      console.log('Analytics data:', data);
      setAnalytics(data);
      setError('');
      setLoading(false);
    } catch (error) {
      console.error('Error fetching analytics:', error);
      setError('Connection failed. Please check your internet connection and try again.');
      setLoading(false);
    }
  };

  const formatNumber = (num) => {
    return num.toLocaleString('fr-FR');
  };

  const getCTRColor = (ctr) => {
    if (ctr >= 5) return 'text-green-600 bg-green-50';
    if (ctr >= 3) return 'text-yellow-600 bg-yellow-50';
    if (ctr >= 2) return 'text-orange-600 bg-orange-50';
    return 'text-red-600 bg-red-50';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Winner Found': return 'bg-green-100 text-green-800';
      case 'Testing': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement des analytics...</p>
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
            onClick={fetchAnalytics}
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
        <title>Admin Analytics | Plomberie Casablanca</title>
        <meta name="description" content="Tableau de bord admin analytics" />
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">📊 Admin Analytics Dashboard</h1>
            <p className="mt-2 text-gray-600">
              Suivi des performances et optimisation des conversions
            </p>
          </div>

          {/* City Filter */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Filtrer par ville
            </label>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="block w-full md:w-64 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Toutes les villes</option>
              {analytics.cities.map(city => (
                <option key={city.citySlug} value={city.citySlug}>
                  {city.targetCity}
                </option>
              ))}
            </select>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-2xl font-bold text-blue-600">{formatNumber(analytics.summary.totalTests)}</div>
              <div className="text-sm text-gray-600">Tests Actifs</div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-2xl font-bold text-green-600">{formatNumber(analytics.summary.activeCities)}</div>
              <div className="text-sm text-gray-600">Villes Actives</div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-2xl font-bold text-purple-600">{formatNumber(analytics.summary.totalImpressions)}</div>
              <div className="text-sm text-gray-600">Total Impressions</div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-2xl font-bold text-orange-600">{formatNumber(analytics.summary.totalClicks)}</div>
              <div className="text-sm text-gray-600">Total Clicks</div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-2xl font-bold text-indigo-600">{analytics.summary.averageCTR}%</div>
              <div className="text-sm text-gray-600">CTR Moyen</div>
            </div>
          </div>

          {/* Performance Trends */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Progression des Tests</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Terminés</span>
                  <span className="text-sm font-semibold text-green-600">{analytics.trends.testingProgress.completed}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">En cours</span>
                  <span className="text-sm font-semibold text-blue-600">{analytics.trends.testingProgress.inProgress}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Besoin de données</span>
                  <span className="text-sm font-semibold text-yellow-600">{analytics.trends.testingProgress.needsData}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance par CTR</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Excellent (5%+)</span>
                  <span className="text-sm font-semibold text-green-600">{analytics.trends.performanceBands.excellent}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Bon (2-5%)</span>
                  <span className="text-sm font-semibold text-yellow-600">{analytics.trends.performanceBands.good}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">À améliorer (&lt;2%)</span>
                  <span className="text-sm font-semibold text-red-600">{analytics.trends.performanceBands.needsImprovement}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Gagnants Trouvés</h3>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">
                  {analytics.summary.winnersFound}
                </div>
                <div className="text-sm text-gray-600">
                  sur {analytics.summary.totalTests} tests
                </div>
                <div className="mt-3 bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full"
                    style={{ width: `${(analytics.summary.winnersFound / analytics.summary.totalTests) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Top Performers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">🏆 Meilleurs CTR</h2>
              </div>
              <div className="p-6">
                {analytics.topPerformers.bestCTR.length === 0 ? (
                  <p className="text-gray-500 text-center">Pas assez de données</p>
                ) : (
                  <div className="space-y-3">
                    {analytics.topPerformers.bestCTR.map((city, index) => (
                      <div key={city.citySlug} className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center text-sm font-semibold text-yellow-800 mr-3">
                            {index + 1}
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">{city.targetCity}</div>
                            <div className="text-sm text-gray-500">{formatNumber(city.impressions)} impressions</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className={`px-2 py-1 rounded text-sm font-semibold ${getCTRColor(city.ctr)}`}>
                            {city.ctr}%
                          </div>
                          <div className="text-xs text-gray-500">{city.clicks} clicks</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">📈 Plus de Trafic</h2>
              </div>
              <div className="p-6">
                {analytics.topPerformers.mostTraffic.length === 0 ? (
                  <p className="text-gray-500 text-center">Pas de trafic</p>
                ) : (
                  <div className="space-y-3">
                    {analytics.topPerformers.mostTraffic.map((city, index) => (
                      <div key={city.citySlug} className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-sm font-semibold text-blue-800 mr-3">
                            {index + 1}
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">{city.targetCity}</div>
                            <div className="text-sm text-gray-500">CTR: {city.ctr}%</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-semibold text-gray-900">
                            {formatNumber(city.impressions)}
                          </div>
                          <div className="text-xs text-gray-500">{city.clicks} clicks</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Detailed City Performance */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">📋 Performance par Ville</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Ville
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Impressions
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Clicks
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      CTR
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Statut
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Gagnant
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {analytics.cities.map((city) => (
                    <tr key={city.citySlug} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{city.targetCity}</div>
                        <div className="text-sm text-gray-500">{city.citySlug}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {formatNumber(city.impressions)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {formatNumber(city.clicks)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getCTRColor(city.ctr)}`}>
                          {city.ctr}%
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(city.status)}`}>
                          {city.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {city.winner ? (
                          <div>
                            <div className="font-medium text-gray-900">{city.winner.ctr}%</div>
                            <div className="text-xs">{city.winner.headline.substring(0, 30)}...</div>
                          </div>
                        ) : (
                          '—'
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
