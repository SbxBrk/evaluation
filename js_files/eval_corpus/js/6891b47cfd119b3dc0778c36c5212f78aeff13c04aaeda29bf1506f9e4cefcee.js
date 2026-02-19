
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.0,-0.0,-6.214535182901292e+307,1000000.0,2.2250738585072014e-308,3.0,-5.0,0.3721518418862805];
FuzzerInjectionPoint(2);
const v2 = Object.seal(v0);
FuzzerInjectionPoint(3);
v2[2] = v2;
FuzzerInjectionPoint(4);
v0.includes(0.1448691127490499, 0.1448691127490499);
FuzzerInjectionPoint(5);