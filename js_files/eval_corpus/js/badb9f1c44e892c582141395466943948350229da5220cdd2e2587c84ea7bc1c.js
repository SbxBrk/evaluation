
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array();
FuzzerInjectionPoint(2);
const v4 = new Uint8ClampedArray(16);
FuzzerInjectionPoint(3);
v4.__proto__ = v2;
FuzzerInjectionPoint(4);
v4.slice();
FuzzerInjectionPoint(5);