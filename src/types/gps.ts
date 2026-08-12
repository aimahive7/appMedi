// ============================================================
// GPS & Map Types
// ============================================================

export interface GpsLocation {
  latitude: number;
  longitude: number;
  timestamp: string;
  accuracy?: number;
}

export interface TrackedUser {
  id: string;
  userId: string;
  name: string;
  role: 'salesman' | 'delivery' | 'retailer' | 'customer';
  phone: string;
  location: GpsLocation;
  status: 'online' | 'offline' | 'idle';
  destination?: GpsLocation;
  destinationName?: string;
  eta?: string;
  distance?: number;
  speed?: number;
  batteryLevel?: number;
}

export interface MapMarker {
  id: string;
  type: 'salesman' | 'retailer' | 'customer' | 'delivery' | 'wholesale' | 'destination';
  label: string;
  latitude: number;
  longitude: number;
  status?: string;
  info?: Record<string, string>;
}

export interface MapRoute {
  id: string;
  name: string;
  points: GpsLocation[];
  color: string;
  waypoints: MapWaypoint[];
  totalDistance: number;
  estimatedTime: number;
}

export interface MapWaypoint {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  type: 'start' | 'stop' | 'end';
  status: 'visited' | 'current' | 'pending';
  arrivalTime?: string;
  departureTime?: string;
  order: number;
}

export interface DeliveryTracking {
  id: string;
  deliveryId: string;
  orderId: string;
  orderNumber: string;
  deliveryPersonId: string;
  deliveryPersonName: string;
  deliveryPersonPhone: string;
  currentLocation: GpsLocation;
  pickupLocation: GpsLocation;
  pickupAddress: string;
  destinationLocation: GpsLocation;
  destinationAddress: string;
  status: 'assigned' | 'picked_up' | 'in_transit' | 'nearby' | 'delivered' | 'failed';
  distanceRemaining: number;
  eta: string;
  startedAt?: string;
  deliveredAt?: string;
}
