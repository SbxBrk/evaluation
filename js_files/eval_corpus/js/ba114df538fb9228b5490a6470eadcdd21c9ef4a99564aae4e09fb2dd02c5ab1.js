
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1,1073741824,3,2147483648,-31269,7,10,-12,13];
FuzzerInjectionPoint(2);
const v3 = new Uint8Array(2943);
FuzzerInjectionPoint(3);
new Int32Array(v0);
FuzzerInjectionPoint(4);
try { BigInt64Array.from(v3); } catch (e) {}
FuzzerInjectionPoint(5);