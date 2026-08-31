import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import {
  AuthProvider,
  HospitalProvider,
  ThemeProvider,
  PermissionProvider,
  PatientProvider,
  DoctorProvider,
  AppointmentProvider,
  MedicalRecordProvider,
  PrescriptionProvider,
  LabProvider,
  BillingProvider,
  PharmacyProvider,
  UserProvider,
} from './context';
import './index.css';
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <AuthProvider>
        <PermissionProvider>
          <UserProvider>
            <PatientProvider>
              <DoctorProvider>
                <AppointmentProvider>
                  <MedicalRecordProvider>
                    <PrescriptionProvider>
                      <LabProvider>
                        <BillingProvider>
                          <PharmacyProvider>
                            <HospitalProvider>
                              <App />
                            </HospitalProvider>
                          </PharmacyProvider>
                        </BillingProvider>
                      </LabProvider>
                    </PrescriptionProvider>
                  </MedicalRecordProvider>
                </AppointmentProvider>
              </DoctorProvider>
            </PatientProvider>
          </UserProvider>
        </PermissionProvider>
      </AuthProvider>
    </ThemeProvider>
  </React.StrictMode>
);