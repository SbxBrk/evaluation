
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = -128n;
FuzzerInjectionPoint(2);
const v6 = new BigInt64Array([v2,9007199254740992n,v2--,v2,-1073741824n]);
FuzzerInjectionPoint(3);
v6.sort();
FuzzerInjectionPoint(4);