
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -536870912;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
const v4 = new Float32Array(255);
FuzzerInjectionPoint(4);
v4.indexOf(v0);
FuzzerInjectionPoint(5);