
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Float32Array(255);
FuzzerInjectionPoint(2);
new Uint32Array(v4);
FuzzerInjectionPoint(3);
!Reflect.set(Reflect);
FuzzerInjectionPoint(4);