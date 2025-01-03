export type identification = {
  idType: string; // e.g., Passport, Driver's License ...
  idNumber: string;
  photo?: string; // URL or file reference for ID photo
};
export type contact = {
  phone?: string;
  email?: string;
  address?: string;
};
export type VisitorType = {
  _id: string; // Unique identifier for the visitor
  name: string; // Full name of the visitor
  identification: identification;
  contact: contact;
  company?: string;
  photoUrl?: string;
  metadata?: Record<string, any>;
  createdAt: Date;
  updatedAt?: Date;
};

export type VisitorFormDataType = Omit<
  VisitorType,
  "_id" | "createdAt" | "updatedAt" | "metadata"
>;

export interface HostType {
  _id: string; // Unique identifier for the visitor
  name: string; // Full name of the visitor
  office?: string;
  strucutre?: string;
  departement?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export type HostFormDataType = Omit<
  HostType,
  "_id" | "createdAt" | "updatedAt"
>;

export interface VisitCheckInType {
  _id: string; // Unique identifier for the visit
  visitorId: VisitorType["_id"]; // Reference to the
  hostId: HostType["_id"];
  purpose?: "Meeting" | "Interview" | "Delivery" | "Personal" | "Other" | null; // Enum for purpose
  date?: string; // The date of the visit
  checkIn?: string;
  checkOut?: string;
  checkOutComment?: string;
  createdAt: Date;
  updatedAt?: Date;
  metadata?: Record<string, any>;
}

export type VisitCheckInFormDataType = Omit<
  VisitCheckInType,
  "_id" | "checkOut" | "checkOutComment" | "createdAt" | "updatedAt"
>;
export interface VisitCheckOutFormDataType
  extends Pick<VisitCheckInType, "checkOut" | "checkOutComment"> {
  checkInId: VisitCheckInType["_id"];
}

export interface additionalInfo {
  // Vehicle Information (if applicable)
  vehicleInfo: {
    isVehicleCarried?: boolean;
    licensePlate?: string;
    type?: string; // e.g., Car, Bike, Truck
  };
  // Comments
  comments?: string;
}
