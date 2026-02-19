
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array(1820);
FuzzerInjectionPoint(2);
v3[576] = 1.137389812204279e+307;
FuzzerInjectionPoint(3);
v3.concat(1820, 1.137389812204279e+307, Array);
FuzzerInjectionPoint(4);