
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(8, { maxByteLength: 1773 });
FuzzerInjectionPoint(2);
v4.slice();
FuzzerInjectionPoint(3);