
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array([247901719,-65536,-9,-65536,8614,8,-536870912,0,65535]);
FuzzerInjectionPoint(2);
v2.toSorted();
FuzzerInjectionPoint(3);