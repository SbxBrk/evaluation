
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigInt64Array();
FuzzerInjectionPoint(2);
const v2 = { __proto__: v1 };
FuzzerInjectionPoint(3);
const v5 = ([v1,v1,v1]).includes.bind(v2);
FuzzerInjectionPoint(4);
try { v5(v5, BigInt64Array, v5); } catch (e) {}
FuzzerInjectionPoint(5);