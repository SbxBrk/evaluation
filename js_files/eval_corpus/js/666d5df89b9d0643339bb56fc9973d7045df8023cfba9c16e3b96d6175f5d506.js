
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int8Array(1073741824);
FuzzerInjectionPoint(2);
const v4 = new ArrayBuffer();
FuzzerInjectionPoint(3);
v4.transfer();
FuzzerInjectionPoint(4);