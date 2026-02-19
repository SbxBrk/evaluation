
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new BigUint64Array(127);
FuzzerInjectionPoint(2);
v4.fill(-2n, 104).reverse();
FuzzerInjectionPoint(3);
v4["sort"]();
FuzzerInjectionPoint(4);