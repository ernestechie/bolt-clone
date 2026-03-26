import { DriverStore, LocationStore, MarkerData } from "@/types/type";
import { create } from "zustand";

type SetUserLocationType = {
  address: string;
  latitude: number;
  longitude: number;
};

const useLocationStore = create<LocationStore>((set) => ({
  userAddress: null,
  userLatitude: null,
  userLongitude: null,
  destinationAddress: null,
  destinationLatitude: null,
  destinationLongitude: null,
  setUserLocation: ({ latitude, longitude, address }: SetUserLocationType) => {
    set({
      userLatitude: latitude,
      userLongitude: longitude,
      userAddress: address,
    });
  },
  setDestinationLocation: ({
    latitude,
    longitude,
    address,
  }: SetUserLocationType) => {
    set({
      destinationAddress: address,
      destinationLatitude: latitude,
      destinationLongitude: longitude,
    });
  },
}));

export default useLocationStore;

export const useDriverStore = create<DriverStore>((set) => ({
  drivers: [
    {
      id: "1",
      first_name: "James",
      last_name: "Wilson",
      driver_id: 1,
      profile_image_url:
        "https://ucarecdn.com/dae59f69-2c1f-48c3-a883-017bcf0f9950/-/preview/1000x666/",
      car_image_url:
        "https://ucarecdn.com/a2dc52b2-8bf7-4e49-9a36-3ffb5229ed02/-/preview/465x466/",
      car_seats: 4,
      rating: 4.8,
      latitude: 0,
      longitude: 0,
      title: "",
      time: 1,
      price: 90,
    },
    {
      id: "2",
      first_name: "David",
      last_name: "Brown",
      driver_id: 2,
      profile_image_url:
        "https://ucarecdn.com/6ea6d83d-ef1a-483f-9106-837a3a5b3f67/-/preview/1000x666/",
      car_image_url:
        "https://ucarecdn.com/a3872f80-c094-409c-82f8-c9ff38429327/-/preview/930x932/",
      car_seats: 5,
      rating: 4.6,
      latitude: 0,
      longitude: 0,
      title: "",
      time: 4,
      price: 80,
    },
    {
      id: "3",
      first_name: "Michael",
      last_name: "Johnson",
      driver_id: 3,
      profile_image_url:
        "https://ucarecdn.com/0330d85c-232e-4c30-bd04-e5e4d0e3d688/-/preview/826x822/",
      car_image_url:
        "https://ucarecdn.com/289764fb-55b6-4427-b1d1-f655987b4a14/-/preview/930x932/",
      car_seats: 4,
      rating: 4.7,
      latitude: 0,
      longitude: 0,
      title: "",
      time: 7,
      price: 60,
    },
    {
      id: "4",
      first_name: "Robert",
      driver_id: 4,
      last_name: "Green",
      profile_image_url:
        "https://ucarecdn.com/fdfc54df-9d24-40f7-b7d3-6f391561c0db/-/preview/626x417/",
      car_image_url:
        "https://ucarecdn.com/b6fb3b55-7676-4ff3-8484-fb115e268d32/-/preview/930x932/",
      car_seats: 4,
      rating: 4.9,
      latitude: 0,
      longitude: 0,
      title: "",
      time: 5,
      price: 20,
    },
  ],
  selectedDriver: null,
  setSelectedDriver: (driverId: string) => {
    set({
      selectedDriver: driverId,
    });
  },
  setDrivers: (drivers: MarkerData[]) => {},
  clearSelectedDriver: () => {},
}));
