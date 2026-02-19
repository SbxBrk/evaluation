
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 9;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
const v4 = new ArrayBuffer(171);
FuzzerInjectionPoint(4);
v4.slice(ArrayBuffer, v0);
FuzzerInjectionPoint(5);