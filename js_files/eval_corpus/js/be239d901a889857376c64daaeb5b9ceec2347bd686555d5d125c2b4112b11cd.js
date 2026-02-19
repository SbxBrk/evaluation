
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array();
FuzzerInjectionPoint(2);
v2.__proto__ = Uint32Array;
FuzzerInjectionPoint(3);
Uint8ClampedArray.from(v2);
FuzzerInjectionPoint(4);