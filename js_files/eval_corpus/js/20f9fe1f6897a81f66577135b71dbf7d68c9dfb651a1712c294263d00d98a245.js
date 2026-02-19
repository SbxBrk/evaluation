
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = [961663144n,4294967295n,13n,4294967295n,536870887n];
FuzzerInjectionPoint(2);
v5.pop();
FuzzerInjectionPoint(3);
const v7 = new BigUint64Array(v5);
FuzzerInjectionPoint(4);
v7.sort();
FuzzerInjectionPoint(5);