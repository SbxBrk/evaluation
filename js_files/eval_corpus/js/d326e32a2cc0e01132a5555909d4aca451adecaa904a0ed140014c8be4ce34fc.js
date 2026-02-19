
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -9223372036854775808n;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
const v4 = new BigInt64Array(0);
FuzzerInjectionPoint(4);
v4[v0] &= 0;
FuzzerInjectionPoint(5);