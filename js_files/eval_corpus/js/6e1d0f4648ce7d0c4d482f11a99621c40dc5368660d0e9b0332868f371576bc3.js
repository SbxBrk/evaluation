
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [Float32Array];
FuzzerInjectionPoint(2);
v2.constructor = BigUint64Array;
FuzzerInjectionPoint(3);
try { v2.concat(Float32Array, Float32Array); } catch (e) {}
FuzzerInjectionPoint(4);