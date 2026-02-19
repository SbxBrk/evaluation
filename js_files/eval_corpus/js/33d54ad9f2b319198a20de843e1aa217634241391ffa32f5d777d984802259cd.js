
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(862, { maxByteLength: 862 });
FuzzerInjectionPoint(2);
const v6 = new DataView(v4);
FuzzerInjectionPoint(3);
v6.e = v6;
FuzzerInjectionPoint(4);