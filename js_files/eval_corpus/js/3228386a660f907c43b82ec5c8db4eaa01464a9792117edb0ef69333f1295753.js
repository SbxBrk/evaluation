
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = ([-865879.4747004735]).fill.call(4294967296);
FuzzerInjectionPoint(2);
const v5 = Symbol.toPrimitive;
FuzzerInjectionPoint(3);
v4[v5] = v5;
FuzzerInjectionPoint(4);
try { v4.toFixed(v4); } catch (e) {}
FuzzerInjectionPoint(5);