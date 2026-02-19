
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([-1000.0,-3.0,1000000000.0,-391956.48061502574,74.35342567444923,1.2989591057435152e+308,Infinity,-1000000.0,301638.9749980981]).toLocaleString();
FuzzerInjectionPoint(2);
const v3 = new Uint32Array();
FuzzerInjectionPoint(3);
try { v3.reduce(v1); } catch (e) {}
FuzzerInjectionPoint(4);