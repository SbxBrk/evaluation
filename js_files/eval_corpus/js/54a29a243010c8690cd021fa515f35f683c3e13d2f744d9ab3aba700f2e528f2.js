
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-6.959557397455196,-4.606127887780237e+307,-1000.0,-1.5435725131554025e+308,2.0,1.0,3.0,-Infinity];
FuzzerInjectionPoint(2);
v0[1] = v0;
FuzzerInjectionPoint(3);
Float32Array.from(v0);
FuzzerInjectionPoint(4);