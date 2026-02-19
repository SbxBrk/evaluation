
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [909.1726578524665,414.4999493915682,0.4081892535606668,4.0,1000000.0,649.9543337370051];
FuzzerInjectionPoint(2);
v3.writable = 3.906001433212598;
FuzzerInjectionPoint(3);
Reflect.defineProperty(Object, "prototype", v3);
FuzzerInjectionPoint(4);