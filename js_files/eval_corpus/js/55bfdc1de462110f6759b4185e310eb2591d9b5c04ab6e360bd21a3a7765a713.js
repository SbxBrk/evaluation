
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-1.7140233819395463e+308,-0.0,1000000000.0,1e-15,709.1952184382728,0.8187481527491431,-5.0,76.76883928632537];
FuzzerInjectionPoint(2);
v1.unshift(-703734505n);
FuzzerInjectionPoint(3);
try { new Uint8Array(v1); } catch (e) {}
FuzzerInjectionPoint(4);