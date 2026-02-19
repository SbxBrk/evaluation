
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [-2147483648,-985.6347828116827,-55711,-985.6347828116827];
FuzzerInjectionPoint(2);
v3.unshift(v3);
FuzzerInjectionPoint(3);
const v7 = new Float32Array(113);
FuzzerInjectionPoint(4);
v7.set(v3);
FuzzerInjectionPoint(5);
v7.toSorted();
FuzzerInjectionPoint(6);