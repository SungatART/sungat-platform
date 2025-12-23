import { useEffect, useState } from 'react';
import { MapPin, Star, Package, Clock, Users, Calendar } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { mockLocations, mockPackages } from '../data/mockData';

interface Location {
  id: string;
  name: string;
  description: string | null;
  address: string;
  city: string;
  location_type: string;
  amenities: string[];
  capacity: number | null;
  hourly_rate: number | null;
  daily_rate: number | null;
  images: string[];
  available: boolean;
  featured: boolean;
}

interface LocationPackage {
  id: string;
  location_id: string;
  name: string;
  description: string | null;
  included_services: string[];
  duration_hours: number;
  price: number;
  available: boolean;
}

const SkeletonLocationLoader = () => (
  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden h-96 animate-pulse">
    <div className="h-48 bg-gray-200"></div>
    <div className="p-6 space-y-4">
      <div className="h-6 bg-gray-200 rounded w-3/4"></div>
      <div className="h-4 bg-gray-200 rounded w-1/2"></div>
      <div className="h-20 bg-gray-200 rounded"></div>
    </div>
  </div>
);

export function LocationsPage() {
  const [locations, setLocations] = useState<Location[]>([]);
  const [packages, setPackages] = useState<Record<string, LocationPackage[]>>({});
  const [loading, setLoading] = useState(true);
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [selectedCity, setSelectedCity] = useState('all');
  const { user } = useAuth();

  const cities = ['all', 'Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Peshawar', 'Quetta', 'Multan'];

  useEffect(() => {
    fetchLocations();
  }, []);

  useEffect(() => {
    if (selectedLocation) {
      fetchPackages(selectedLocation.id);
    }
  }, [selectedLocation]);

  const fetchLocations = async () => {
    try {
      const { data, error } = await supabase
        .from('locations')
        .select('*')
        .eq('available', true)
        .order('featured', { ascending: false })
        .order('created_at', { ascending: false });

      if (error) {
        console.warn('Supabase error using mock data');
        setLocations(mockLocations);
        return;
      }

      if (!data || data.length === 0) {
        setLocations(mockLocations);
      } else {
        setLocations(data);
      }
    } catch (error) {
      console.error('Error fetching locations:', error);
      setLocations(mockLocations);
    } finally {
      setLoading(false);
    }
  };

  const fetchPackages = async (locationId: string) => {
    try {
      const { data, error } = await supabase
        .from('location_packages')
        .select('*')
        .eq('location_id', locationId)
        .eq('available', true);

      if (error) {
        if (locationId in mockPackages) {
          setPackages((prev) => ({ ...prev, [locationId]: (mockPackages as unknown as Record<string, LocationPackage[]>)[locationId] }));
        }
        return;
      }

      if (!data || data.length === 0) {
        // Check if we have mock packages for this mock location
        if (locationId in mockPackages) {
          setPackages((prev) => ({ ...prev, [locationId]: (mockPackages as unknown as Record<string, LocationPackage[]>)[locationId] }));
        }
      } else {
        setPackages((prev) => ({ ...prev, [locationId]: data }));
      }
    } catch (error) {
      console.error('Error fetching packages:', error);
      // Fallback
      if (locationId in mockPackages) {
        setPackages((prev) => ({ ...prev, [locationId]: (mockPackages as unknown as Record<string, LocationPackage[]>)[locationId] }));
      }
    }
  };

  const handleBooking = async (locationId: string, packageId?: string) => {
    if (!user) {
      alert('Please sign in to book locations');
      return;
    }

    const startDate = prompt('Enter start date (YYYY-MM-DD):');
    const endDate = prompt('Enter end date (YYYY-MM-DD):');
    const message = prompt('Add a message (optional):');

    if (!startDate || !endDate) return;

    try {
      const { error } = await supabase.from('bookings').insert({
        client_id: user.id,
        location_id: locationId,
        package_id: packageId || null,
        start_date: startDate,
        end_date: endDate,
        message: message || null,
        status: 'pending',
      });

      if (error) throw error;
      alert('Booking request sent successfully!');
      setSelectedLocation(null);
    } catch (error) {
      console.error('Error creating booking:', error);
      alert('Failed to create booking. Please try again.');
    }
  };

  const filteredLocations = selectedCity === 'all'
    ? locations
    : locations.filter(loc => loc.city === selectedCity);

  if (loading) {
    return (
      <div className="flex-1 bg-white font-montserrat p-4 sm:p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <SkeletonLocationLoader />
          <SkeletonLocationLoader />
          <SkeletonLocationLoader />
          <SkeletonLocationLoader />
          <SkeletonLocationLoader />
          <SkeletonLocationLoader />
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
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1920"
            alt="Locations Background"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black"></div>
        </div>
        <div className="absolute inset-0 pattern-grid-white opacity-10 z-0"></div>

        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <span className="inline-block text-xs font-bold tracking-[0.3em] text-gray-400 mb-4 uppercase">Scout & Book</span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6 tracking-tighter">FIND LOCATIONS</h2>
          <p className="text-gray-300 text-base sm:text-lg md:text-xl lg:text-2xl max-w-2xl mx-auto font-light leading-relaxed">
            Discover specific shooting environments for your next production.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12 lg:py-16">
        <div className="mb-10 flex items-center gap-2 overflow-x-auto pb-4 scrollbar-hide">
          <div className="bg-gray-100 p-2 rounded-full mr-2">
            <MapPin className="w-5 h-5 text-gray-600 flex-shrink-0" />
          </div>
          {cities.map((city) => (
            <button
              key={city}
              onClick={() => setSelectedCity(city)}
              className={`px-6 py-2 rounded-full font-semibold text-sm transition-all duration-300 whitespace-nowrap border-2 ${selectedCity === city
                ? 'bg-black text-white border-black shadow-lg translate-y-[-1px]'
                : 'bg-white text-gray-600 border-gray-200 hover:border-black hover:text-black'
                }`}
            >
              {city === 'all' ? 'All Cities' : city}
            </button>
          ))}
        </div>

        {filteredLocations.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
            <MapPin className="w-20 h-20 text-gray-300 mx-auto mb-6" />
            <p className="text-xl text-gray-500 font-medium">No locations found in this city</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {filteredLocations.map((location) => (
              <div
                key={location.id}
                className="group bg-white rounded-2xl shadow-sm hover:shadow-brutal hover:border-black border border-gray-100 transition-all duration-300 overflow-hidden cursor-pointer"
                onClick={() => setSelectedLocation(location)}
              >
                <div className="aspect-video bg-gray-100 relative overflow-hidden">
                  {location.images[0] ? (
                    <img
                      src={location.images[0]}
                      alt={location.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-50">
                      <MapPin className="w-24 h-24 text-gray-200" />
                    </div>
                  )}
                  {location.featured && (
                    <div className="absolute top-3 right-3 bg-black text-white px-3 py-1 rounded-full flex items-center space-x-1 text-xs font-bold shadow-lg">
                      <Star className="w-3 h-3 fill-white" />
                      <span>FEATURED</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-xl text-black mb-1 group-hover:underline decoration-2 underline-offset-4">
                    {location.name}
                  </h3>
                  <p className="text-sm text-gray-500 font-semibold mb-3 capitalize tracking-wide">
                    {location.location_type.replace('_', ' ')}
                  </p>

                  <div className="flex items-center space-x-2 text-sm text-gray-600 mb-4">
                    <MapPin className="w-4 h-4" />
                    <span>{location.city}</span>
                  </div>

                  {location.amenities.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {location.amenities.slice(0, 3).map((amenity, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-full border border-gray-200"
                        >
                          {amenity}
                        </span>
                      ))}
                    </div>
                  )}

                  {location.daily_rate && (
                    <div className="pt-4 border-t border-gray-100">
                      <p className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-1">Daily Rate</p>
                      <p className="text-lg font-black text-black">
                        PKR {location.daily_rate.toLocaleString()}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedLocation && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-all"
          onClick={() => setSelectedLocation(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl overflow-hidden animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-video bg-gray-100 relative">
              {selectedLocation.images[0] ? (
                <img
                  src={selectedLocation.images[0]}
                  alt={selectedLocation.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <MapPin className="w-32 h-32 text-gray-300" />
                </div>
              )}
              <div className="absolute top-4 right-4 cursor-pointer bg-white/20 backdrop-blur-md p-2 rounded-full hover:bg-white/40 transition-colors" onClick={() => setSelectedLocation(null)}>
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-8 gap-4">
                <div>
                  <h3 className="text-3xl font-black text-black mb-2">
                    {selectedLocation.name}
                  </h3>
                  <div className="flex items-center gap-3">
                    <div className="inline-block bg-black text-white px-3 py-1 rounded-lg text-sm font-bold uppercase tracking-wide">
                      {selectedLocation.location_type.replace('_', ' ')}
                    </div>
                    <div className="flex items-center text-gray-600 font-medium">
                      <MapPin className="w-5 h-5 mr-1" />
                      <span>{selectedLocation.address}, {selectedLocation.city}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2 md:text-right">
                  {selectedLocation.daily_rate && (
                    <div>
                      <p className="text-3xl font-black text-black">
                        PKR {selectedLocation.daily_rate.toLocaleString()}
                      </p>
                      <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider">Daily Rate</p>
                    </div>
                  )}
                  {selectedLocation.hourly_rate && (
                    <p className="text-sm text-gray-600 font-medium">
                      Hourly: PKR {selectedLocation.hourly_rate.toLocaleString()}
                    </p>
                  )}
                </div>
              </div>

              {selectedLocation.description && (
                <div className="mb-8">
                  <h4 className="font-bold text-gray-900 mb-3 uppercase text-sm tracking-wider">About Location</h4>
                  <p className="text-gray-700 leading-relaxed text-lg">{selectedLocation.description}</p>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                {selectedLocation.amenities.length > 0 && (
                  <div>
                    <h4 className="font-bold text-gray-900 mb-3 uppercase text-sm tracking-wider">Amenities</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedLocation.amenities.map((amenity, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-gray-100 text-black border border-gray-200 text-sm font-semibold rounded-lg"
                        >
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {selectedLocation.capacity && (
                  <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <div className="flex items-center gap-4">
                      <div className="bg-white p-3 rounded-full shadow-sm">
                        <Users className="w-6 h-6 text-black" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 font-bold uppercase tracking-wide">Capacity</p>
                        <p className="text-xl font-bold text-black">{selectedLocation.capacity} People</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {packages[selectedLocation.id] && packages[selectedLocation.id].length > 0 && (
                <div className="mb-8">
                  <h4 className="font-bold text-gray-900 mb-4 uppercase text-sm tracking-wider flex items-center gap-2">
                    <Package className="w-5 h-5" />
                    Available Packages
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {packages[selectedLocation.id].map((pkg) => (
                      <div
                        key={pkg.id}
                        className="border border-gray-200 rounded-2xl p-6 hover:border-black transition-all duration-300 group"
                      >
                        <div className="flex justify-between items-start mb-4">
                          <h5 className="font-bold text-lg text-black group-hover:underline decoration-2">{pkg.name}</h5>
                          <div className="text-right">
                            <p className="font-black text-xl">PKR {pkg.price.toLocaleString()}</p>
                            <p className="text-xs text-gray-500 font-bold flex items-center justify-end gap-1">
                              <Clock className="w-3 h-3" />
                              {pkg.duration_hours}H
                            </p>
                          </div>
                        </div>

                        {pkg.description && (
                          <p className="text-gray-600 text-sm mb-4">{pkg.description}</p>
                        )}

                        {pkg.included_services.length > 0 && (
                          <div className="flex flex-wrap gap-1 mb-6">
                            {pkg.included_services.map((service, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-semibold rounded"
                              >
                                {service}
                              </span>
                            ))}
                          </div>
                        )}

                        <button
                          onClick={() => handleBooking(selectedLocation.id, pkg.id)}
                          className="w-full bg-black text-white py-3 rounded-xl font-bold hover:bg-gray-800 transition-colors flex items-center justify-center space-x-2 text-sm"
                        >
                          <span>Select Package</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <button
                onClick={() => handleBooking(selectedLocation.id)}
                className="w-full bg-black text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 flex items-center justify-center space-x-3 text-lg"
              >
                <Calendar className="w-5 h-5" />
                <span>Book Custom Dates</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
