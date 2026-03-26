import { icons } from "@/constants";
import { calculateRegion, generateMarkersFromData } from "@/lib/map";
import useLocationStore, { useDriverStore } from "@/store";
import { MarkerData } from "@/types/type";
import { useEffect, useRef, useState } from "react";

import { Alert, Dimensions, Platform, View } from "react-native";
import MapView, { LatLng, Marker, PROVIDER_DEFAULT } from "react-native-maps";

import MapViewDirections from "react-native-maps-directions";

interface MapProps {
  initialRegion?: {
    latitude: number;
    longitude: number;
  };
  destinationLatitude?: number;
  destinationLongitude?: number;
  hideRoute?: boolean;
  autoMoveToDestinationLocation?: boolean;
}

const GOOGLE_PLACES_API_KEY = process.env.EXPO_PUBLIC_GOOGLE_API_KEY!;

const screen = Dimensions.get("window");
const ASPECT_RATIO = screen.width / screen.height;
const LATITUDE_DELTA = 0.04;
const LONGITUDE_DELTA = LATITUDE_DELTA * ASPECT_RATIO;

export default function Map({
  initialRegion,
  destinationLatitude,
  destinationLongitude,
  hideRoute = false,
  autoMoveToDestinationLocation = false,
}: MapProps) {
  const mapRef = useRef<MapView>(null);

  const { destinationAddress } = useLocationStore();
  const region = calculateRegion({
    destinationLatitude,
    destinationLongitude,
    userLatitude: initialRegion?.latitude!,
    userLongitude: initialRegion?.longitude!,
  });

  const { drivers, selectedDriver } = useDriverStore();
  const [markers, setMarkers] = useState<MarkerData[]>([]);
  const [polylineCoords, setPolylineCoords] = useState<LatLng[]>([]);

  useEffect(() => {
    if (!Array.isArray(drivers) || drivers?.length === 0) return;
    if (!initialRegion || !initialRegion.latitude || !initialRegion.longitude)
      return;

    // Generate and populate the map with markers
    const newMarkers = generateMarkersFromData({
      data: drivers,
      userLatitude: initialRegion?.latitude,
      userLongitude: initialRegion?.longitude,
    });

    setMarkers(newMarkers);
  }, [drivers, initialRegion]);

  // Automatically move the map to the destination location
  useEffect(() => {
    if (!autoMoveToDestinationLocation) return;

    if (destinationLatitude && destinationLongitude && initialRegion) {
      moveToLocation(destinationLatitude, destinationLongitude);
      // fetchRouteCoordinates(
      //   {
      //     latitude: initialRegion?.latitude,
      //     longitude: initialRegion?.longitude,
      //   },
      //   {
      //     latitude: destinationLatitude,
      //     longitude: destinationLongitude,
      //   },
      // );
    }
  }, [
    initialRegion,
    destinationLatitude,
    destinationLongitude,
    autoMoveToDestinationLocation,
  ]);

  // Move to location
  const moveToLocation = async (latitude: number, longitude: number) => {
    if (!mapRef.current || !initialRegion) return;

    // Resize the map's camera view so that your source and destination markers are in the viewport on the screen, with padding on the edges for breathing room.
    mapRef.current.fitToCoordinates(
      [
        {
          latitude: initialRegion?.latitude,
          longitude: initialRegion?.longitude,
        },
        {
          latitude,
          longitude,
        },
      ],
      {
        edgePadding: { top: 40, right: 40, bottom: 40, left: 40 },
        animated: true,
      },
    );

    // mapRef.current?.animateToRegion(
    //   {
    //     latitude,
    //     longitude,
    //     latitudeDelta: LATITUDE_DELTA,
    //     longitudeDelta: LONGITUDE_DELTA,
    //   },
    //   2000,
    // );
  };

  // Fetch route coordinates from google maps directions API
  const fetchRouteCoordinates = async (source: LatLng, destination: LatLng) => {
    try {
      const url = `https://maps.googleapis.com/maps/api/directions/json?origin=${source.latitude},${source.longitude}&destination=${destination.latitude},${destination.longitude}&key=${GOOGLE_PLACES_API_KEY}`;

      const response = await fetch(url);
      const json = await response.json();

      if (json.routes.length) {
        const mapPoints = json?.routes?.[0]?.overview_polyline?.points ?? [];
        const points = decodePolyline(mapPoints);
        setPolylineCoords(points);

        console.log("points", points);

        return points;
      } else {
        Alert.alert("Route not found");
        return [];
      }
    } catch (error) {
      Alert.alert("Error fetching route", String(error));
      return [];
    }
  };

  // Polyline decoder
  // https://mobisoftinfotech.com/resources/blog/app-development/react-native-maps-interactive-google-maps-tutorial
  const decodePolyline = (t: string, e = 5) => {
    let points = [];
    let index = 0,
      lat = 0,
      lng = 0;

    while (index < t.length) {
      let b,
        shift = 0,
        result = 0;
      do {
        b = t.charCodeAt(index++) - 63;
        result |= (b & 0x1f) << shift;
        shift += 5;
      } while (b >= 0x20);
      let dlat = result & 1 ? ~(result >> 1) : result >> 1;
      lat += dlat;

      shift = 0;
      result = 0;
      do {
        b = t.charCodeAt(index++) - 63;
        result |= (b & 0x1f) << shift;
        shift += 5;
      } while (b >= 0x20);
      let dlng = result & 1 ? ~(result >> 1) : result >> 1;
      lng += dlng;

      points.push({
        latitude: lat / 1e5,
        longitude: lng / 1e5,
      });
    }

    return points;
  };

  console.log([Platform.OS], "hideRoute ->", hideRoute);
  console.log([Platform.OS], "initialRegion ->", initialRegion);

  return (
    <View
      style={{ flex: 1, borderRadius: 10, overflow: "hidden" }}
      className="border border-primary-300"
    >
      <MapView
        ref={mapRef}
        provider={PROVIDER_DEFAULT}
        style={{ flex: 1 }}
        tintColor="black"
        mapType={Platform.select({ ios: "mutedStandard", android: undefined })}
        showsPointsOfInterest={false}
        initialRegion={region}
        showsUserLocation
        userInterfaceStyle="light"
      >
        {/* Plot coordinates for the polyline */}
        {/* {polylineCoords && polylineCoords.length > 0 && (
          <Polyline
            coordinates={polylineCoords}
            strokeColor="hotpink" // Black color
            strokeWidth={4}
          />
        )} */}
        {!hideRoute && destinationLatitude && destinationLongitude && (
          <Marker
            coordinate={{
              latitude: destinationLatitude,
              longitude: destinationLongitude,
            }}
            title={destinationAddress || ""}
          />
        )}

        {/* Plot the destination route */}
        {!hideRoute &&
          destinationLatitude &&
          destinationLongitude &&
          initialRegion && (
            <MapViewDirections
              origin={{
                latitude: initialRegion?.latitude,
                longitude: initialRegion?.longitude,
              }}
              destination={{
                latitude: destinationLatitude,
                longitude: destinationLongitude,
              }}
              apikey={GOOGLE_PLACES_API_KEY}
              strokeColor={"hotpink"}
              strokeWidth={4}
            />
          )}

        {/* Populate map with driver markers */}
        {markers.map((marker) => {
          return (
            <Marker
              key={marker.id}
              title={marker.title}
              coordinate={{
                latitude: marker.latitude,
                longitude: marker.longitude,
              }}
              image={
                selectedDriver === marker.id
                  ? icons.selectedMarker
                  : icons.marker
              }
            ></Marker>
          );
        })}
      </MapView>
    </View>
  );
}
