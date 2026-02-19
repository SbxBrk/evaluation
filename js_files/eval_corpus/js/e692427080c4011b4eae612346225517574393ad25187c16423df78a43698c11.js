
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(257);
FuzzerInjectionPoint(2);
v2[159] = v2;
FuzzerInjectionPoint(3);
const v4 = new Date(257);
FuzzerInjectionPoint(4);
v2.includes(v4.setFullYear());
FuzzerInjectionPoint(5);