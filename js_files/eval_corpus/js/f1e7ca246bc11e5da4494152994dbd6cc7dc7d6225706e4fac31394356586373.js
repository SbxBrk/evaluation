
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
gc();
FuzzerInjectionPoint(2);
const v3 = new Uint16Array();
FuzzerInjectionPoint(3);
v3.buffer.transfer();
FuzzerInjectionPoint(4);