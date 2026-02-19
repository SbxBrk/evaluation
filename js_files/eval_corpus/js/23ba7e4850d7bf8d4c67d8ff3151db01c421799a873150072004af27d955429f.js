
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = [961663144n,-65537n,13n,500767158n,536870887n];
FuzzerInjectionPoint(2);
v6.pop();
FuzzerInjectionPoint(3);
v6.pop();
FuzzerInjectionPoint(4);
const v9 = new BigUint64Array(v6);
FuzzerInjectionPoint(5);
v9.sort();
FuzzerInjectionPoint(6);