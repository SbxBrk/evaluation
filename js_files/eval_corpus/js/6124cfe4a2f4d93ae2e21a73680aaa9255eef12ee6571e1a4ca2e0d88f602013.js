
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [536870912,-65537,-74864770,-9223372036854775807,1073741824,916164188,10000,127,0];
FuzzerInjectionPoint(2);
const v1 = { __proto__: v0 };
FuzzerInjectionPoint(3);
const v4 = new Float64Array(1621);
FuzzerInjectionPoint(4);
v4.set(v1);
FuzzerInjectionPoint(5);
v4.sort();
FuzzerInjectionPoint(6);