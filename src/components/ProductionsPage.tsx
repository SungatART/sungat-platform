import { useEffect, useState } from 'react';
import { Building2, CheckCircle, Globe, MapPin } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { mockProductions } from '../data/mockData';

interface ProductionHouse {
  id: string;
  company_name: string;
  description: string | null;
  services_offered: string[];
  past_projects: Array<{ name: string; year: string; role: string }>;
  website: string | null;
  address: string | null;
  logo_url: string | null;
  images: string[];
  verified: boolean;
  profiles: {
    city: string | null;
    phone: string | null;
  };
}

export function ProductionsPage() {
  const [productions, setProductions] = useState<ProductionHouse[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduction, setSelectedProduction] = useState<ProductionHouse | null>(null);

  useEffect(() => {
    fetchProductions();
  }, []);

  const fetchProductions = async () => {
    try {
      const { data, error } = await supabase
        .from('production_houses')
        .select(`
          *,
          profiles (
            city,
            phone
          )
        `)
        .order('verified', { ascending: false })
        .order('created_at', { ascending: false });

      if (error) {
        console.warn("Supabase error using mock data");
        setProductions(mockProductions);
        return;
      }

      if (!data || data.length === 0) {
        setProductions(mockProductions);
      } else {
        setProductions(data);
      }
    } catch (error) {
      console.error('Error fetching production houses:', error);
      setProductions(mockProductions);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[50vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading production houses...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-white font-montserrat">
      <div className="relative bg-black text-white py-12 sm:py-16 lg:py-20 px-4 shadow-xl overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&q=80&w=1920"
            alt="Production Background"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black"></div>
        </div>
        <div className="absolute inset-0 pattern-grid-white opacity-10 z-0"></div>

        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <span className="inline-block text-xs font-bold tracking-[0.3em] text-gray-400 mb-4 uppercase">Partners & Studios</span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6 tracking-tighter">PRODUCTION HOUSES</h2>
          <p className="text-gray-300 text-base sm:text-lg md:text-xl lg:text-2xl max-w-2xl mx-auto font-light leading-relaxed">
            Partner with top-tier production companies for your vision.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12 lg:py-16">
        {productions.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
            <Building2 className="w-20 h-20 text-gray-300 mx-auto mb-6" />
            <p className="text-xl text-gray-500 font-medium">No production houses found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {productions.map((production) => (
              <div
                key={production.id}
                className="group bg-white rounded-2xl shadow-sm hover:shadow-brutal hover:border-black border border-gray-100 transition-all duration-300 overflow-hidden cursor-pointer"
                onClick={() => setSelectedProduction(production)}
              >
                <div className="aspect-video bg-gray-100 relative flex items-center justify-center overflow-hidden">
                  {production.logo_url ? (
                    <img
                      src={production.logo_url}
                      alt={production.company_name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                    />
                  ) : (
                    <Building2 className="w-24 h-24 text-gray-300" />
                  )}
                  {production.verified && (
                    <div className="absolute top-3 right-3 bg-black text-white px-3 py-1 rounded-full flex items-center space-x-1 text-xs font-bold shadow-lg">
                      <CheckCircle className="w-3 h-3 fill-white" />
                      <span>VERIFIED</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-xl text-black mb-2 group-hover:underline decoration-2 underline-offset-4">
                    {production.company_name}
                  </h3>
                  {production.description && (
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2 leading-relaxed">
                      {production.description}
                    </p>
                  )}

                  {production.profiles.city && (
                    <div className="flex items-center space-x-2 text-sm text-gray-600 mb-4">
                      <MapPin className="w-4 h-4" />
                      <span>{production.profiles.city}</span>
                    </div>
                  )}

                  {production.services_offered.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-100">
                      {production.services_offered.slice(0, 3).map((service, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-full border border-gray-200"
                        >
                          {service}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedProduction && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-all"
          onClick={() => setSelectedProduction(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl overflow-hidden animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-video bg-gray-100 flex items-center justify-center relative">
              {selectedProduction.logo_url ? (
                <img
                  src={selectedProduction.logo_url}
                  alt={selectedProduction.company_name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <Building2 className="w-32 h-32 text-gray-300" />
              )}
              <div className="absolute top-4 right-4 cursor-pointer bg-white/20 backdrop-blur-md p-2 rounded-full hover:bg-white/40 transition-colors" onClick={() => setSelectedProduction(null)}>
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-8 gap-4">
                <div>
                  <h3 className="text-3xl font-black text-black mb-2 flex items-center gap-3">
                    <span>{selectedProduction.company_name}</span>
                    {selectedProduction.verified && (
                      <CheckCircle className="w-6 h-6 text-black fill-white" />
                    )}
                  </h3>
                  <div className="flex items-center gap-4 text-gray-600">
                    {selectedProduction.profiles.city && (
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-5 h-5" />
                        <span>{selectedProduction.address || selectedProduction.profiles.city}</span>
                      </div>
                    )}
                    {selectedProduction.website && (
                      <a
                        href={selectedProduction.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-1 text-black font-semibold hover:underline"
                      >
                        <Globe className="w-4 h-4" />
                        <span>Website</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {selectedProduction.description && (
                <div className="mb-8">
                  <h4 className="font-bold text-gray-900 mb-3 uppercase text-sm tracking-wider">About Company</h4>
                  <p className="text-gray-700 leading-relaxed text-lg">{selectedProduction.description}</p>
                </div>
              )}

              {selectedProduction.services_offered.length > 0 && (
                <div className="mb-8">
                  <h4 className="font-bold text-gray-900 mb-3 uppercase text-sm tracking-wider">Services Offered</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduction.services_offered.map((service, idx) => (
                      <span
                        key={idx}
                        className="px-4 py-2 bg-gray-100 text-black border border-gray-200 text-sm font-semibold rounded-lg"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {selectedProduction.past_projects.length > 0 && (
                <div className="mb-8">
                  <h4 className="font-bold text-gray-900 mb-4 uppercase text-sm tracking-wider">Past Projects</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedProduction.past_projects.map((project, idx) => (
                      <div
                        key={idx}
                        className="border border-gray-200 rounded-xl p-4 hover:border-black transition-colors"
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-bold text-lg text-black">{project.name}</p>
                            <p className="text-sm text-gray-600 font-medium mt-1">{project.role}</p>
                          </div>
                          <span className="text-xs font-bold px-2 py-1 bg-gray-100 rounded-md">{project.year}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedProduction.profiles.phone && (
                <div className="bg-black text-white p-6 rounded-2xl flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm font-bold uppercase tracking-wider mb-1">Contact for Inquiries</p>
                    <p className="text-2xl font-black">
                      {selectedProduction.profiles.phone}
                    </p>
                  </div>
                  <button className="bg-white text-black px-6 py-3 rounded-xl font-bold hover:bg-gray-200 transition-colors">
                    Call Now
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
