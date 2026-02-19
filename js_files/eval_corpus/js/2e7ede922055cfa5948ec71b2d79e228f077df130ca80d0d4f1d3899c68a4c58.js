
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(2162, { maxByteLength: 536870912 });
FuzzerInjectionPoint(2);
const v7 = new Int16Array(v5);
FuzzerInjectionPoint(3);
v7.lastIndexOf(4.294615575916808);
FuzzerInjectionPoint(4);