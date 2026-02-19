
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(14, { maxByteLength: 3704 });
FuzzerInjectionPoint(2);
v4.transfer();
FuzzerInjectionPoint(3);