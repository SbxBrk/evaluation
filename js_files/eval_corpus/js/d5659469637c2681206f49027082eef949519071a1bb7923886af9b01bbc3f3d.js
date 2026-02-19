
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int16Array();
FuzzerInjectionPoint(2);
const v6 = new ArrayBuffer(2093, { maxByteLength: 2093 });
FuzzerInjectionPoint(3);
const v8 = new Float64Array(v6);
FuzzerInjectionPoint(4);
v8.fill(v1);
FuzzerInjectionPoint(5);