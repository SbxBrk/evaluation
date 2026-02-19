
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [Infinity,Infinity];
FuzzerInjectionPoint(2);
v1[Symbol.isConcatSpreadable] = Infinity;
FuzzerInjectionPoint(3);
v1.concat(Infinity, Infinity, v1, Infinity);
FuzzerInjectionPoint(4);