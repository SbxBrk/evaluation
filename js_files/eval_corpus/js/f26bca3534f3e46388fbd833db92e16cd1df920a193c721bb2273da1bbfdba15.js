
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(255);
FuzzerInjectionPoint(2);
v2.reverse();
FuzzerInjectionPoint(3);
const v5 = new Float64Array();
FuzzerInjectionPoint(4);
v5.__proto__ = Uint32Array;
FuzzerInjectionPoint(5);