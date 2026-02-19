
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = [961663144n,257n,13n,500767158n,536870887n];
FuzzerInjectionPoint(2);
v6.pop();
FuzzerInjectionPoint(3);
const v8 = new BigUint64Array(v6);
FuzzerInjectionPoint(4);
v8.sort();
FuzzerInjectionPoint(5);