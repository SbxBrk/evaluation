
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor(constructor, -1752314551, -1752314551);
FuzzerInjectionPoint(2);
const v3 = v2.Error;
FuzzerInjectionPoint(3);
v3.stackTraceLimit = -1752314551;
FuzzerInjectionPoint(4);
const v4 = {};
FuzzerInjectionPoint(5);
try { v4.fromEntries(v2, v3, v4, constructor, -1752314551); } catch (e) {}
FuzzerInjectionPoint(6);