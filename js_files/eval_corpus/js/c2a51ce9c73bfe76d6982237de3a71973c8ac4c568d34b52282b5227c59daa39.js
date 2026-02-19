
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [2.0,-0.0,-6.214535182901292e+307,1000000.0,2.2250738585072014e-308,3.0,-5.0,0.3721518418862805];
FuzzerInjectionPoint(2);
v2.splice(Int8Array);
FuzzerInjectionPoint(3);
Object.seal(v2);
FuzzerInjectionPoint(4);
v2.length = 18331;
FuzzerInjectionPoint(5);