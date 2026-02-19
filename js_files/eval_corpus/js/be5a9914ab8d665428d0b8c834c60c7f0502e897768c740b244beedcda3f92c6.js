
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new BigUint64Array([-2n,-128n,-2n,500767158n,-53262n]);
FuzzerInjectionPoint(2);
v6.sort();
FuzzerInjectionPoint(3);