
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = new Uint16Array(1000);
FuzzerInjectionPoint(2);
[v2] = v2;
FuzzerInjectionPoint(3);
const v5 = new Uint8Array(5);
FuzzerInjectionPoint(4);
v5.indexOf(v2);
FuzzerInjectionPoint(5);