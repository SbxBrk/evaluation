
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int32Array();
FuzzerInjectionPoint(2);
const v4 = constructor(constructor, constructor).load;
FuzzerInjectionPoint(3);
try { v4(v1); } catch (e) {}
FuzzerInjectionPoint(4);