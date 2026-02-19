
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([-1000.0,-3.0,1000000000.0,-391956.48061502574,74.35342567444923,1.2989591057435152e+308,Infinity,-1000000.0,301638.9749980981]).toLocaleString();
FuzzerInjectionPoint(2);
const v4 = new Uint32Array(3127);
FuzzerInjectionPoint(3);
v4.join().replaceAll(v1);
FuzzerInjectionPoint(4);