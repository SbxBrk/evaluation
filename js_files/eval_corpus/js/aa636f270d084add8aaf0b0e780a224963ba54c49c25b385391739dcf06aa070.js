
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-689196.9022430313];
FuzzerInjectionPoint(2);
v1.pop();
FuzzerInjectionPoint(3);
v1.concat(Uint16Array);
FuzzerInjectionPoint(4);