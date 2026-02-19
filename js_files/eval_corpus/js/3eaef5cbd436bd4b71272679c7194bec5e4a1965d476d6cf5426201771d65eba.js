
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [4096,65536,65536,-536870912,-43100,-9,-4,9223372036854775807];
FuzzerInjectionPoint(2);
const v1 = { __proto__: v0 };
FuzzerInjectionPoint(3);
v1.reverse();
FuzzerInjectionPoint(4);
const v5 = new Float64Array(1621);
FuzzerInjectionPoint(5);
v5.set(v1);
FuzzerInjectionPoint(6);
v5.sort();
FuzzerInjectionPoint(7);