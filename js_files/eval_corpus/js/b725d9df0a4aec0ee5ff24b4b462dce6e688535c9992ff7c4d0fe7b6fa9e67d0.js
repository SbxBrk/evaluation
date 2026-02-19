
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(11);
FuzzerInjectionPoint(2);
const v4 = new Float64Array(11);
FuzzerInjectionPoint(3);
v2.__proto__ = v4;
FuzzerInjectionPoint(4);
v2.slice();
FuzzerInjectionPoint(5);