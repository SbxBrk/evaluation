
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = 3;
FuzzerInjectionPoint(2);
v2--;
FuzzerInjectionPoint(3);
const v4 = new BigUint64Array(v2);
FuzzerInjectionPoint(4);
v4[0] = 8n;
FuzzerInjectionPoint(5);
v4.toSorted();
FuzzerInjectionPoint(6);