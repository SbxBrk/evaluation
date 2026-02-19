
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = JSON.stringify([3.0,-2.0,2.220446049250313e-16,-1.7976931348623157e+308,1000.0,76491.54821541393,-5.0,9.965057710966804e+307,Infinity,1000000.0]);
FuzzerInjectionPoint(2);
try { JSON.parse(v3, Uint8Array); } catch (e) {}
FuzzerInjectionPoint(3);