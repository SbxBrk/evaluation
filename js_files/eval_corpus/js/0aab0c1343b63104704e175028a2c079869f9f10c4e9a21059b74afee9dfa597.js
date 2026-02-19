
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(2162, { maxByteLength: 536870912 });
FuzzerInjectionPoint(2);
const v6 = new Int16Array(v4);
FuzzerInjectionPoint(3);
v6.lastIndexOf(536870912);
FuzzerInjectionPoint(4);