
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new SharedArrayBuffer(2459);
FuzzerInjectionPoint(2);
let v5 = "dispose" << -1.0;
FuzzerInjectionPoint(3);
v5++;
FuzzerInjectionPoint(4);
v3.slice(v5);
FuzzerInjectionPoint(5);