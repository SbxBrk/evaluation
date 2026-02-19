
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float64Array();
FuzzerInjectionPoint(2);
const v4 = new BigUint64Array(12);
FuzzerInjectionPoint(3);
const v7 = new Int32Array(16);
FuzzerInjectionPoint(4);
v4["join"](...v7) in v1;
FuzzerInjectionPoint(5);