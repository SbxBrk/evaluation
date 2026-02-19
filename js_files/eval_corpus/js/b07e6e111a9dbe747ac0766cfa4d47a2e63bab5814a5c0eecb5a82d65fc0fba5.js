
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(862);
FuzzerInjectionPoint(2);
new DataView(v4, 64, 129);
FuzzerInjectionPoint(3);