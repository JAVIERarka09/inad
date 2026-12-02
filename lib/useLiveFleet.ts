"use client";

import { useEffect, useState } from "react";
import { CARS, Car } from "./cars";
import { FleetStatus, getLiveCustomerCars } from "./adminStore";

export type LiveCar = Car & {
  fleetStatus?: FleetStatus;
  availableUnits?: number;
};

/**
 * React hook returning the live fleet synchronized with Admin changes
 * (add, edit, price update, photo upload, status toggle, and delete).
 */
export function useLiveFleet(): LiveCar[] {
  const [cars, setCars] = useState<LiveCar[]>(() => CARS);

  useEffect(() => {
    const sync = () => {
      setCars(getLiveCustomerCars());
    };

    sync();
    window.addEventListener("inad_fleet_updated", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("inad_fleet_updated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return cars;
}
