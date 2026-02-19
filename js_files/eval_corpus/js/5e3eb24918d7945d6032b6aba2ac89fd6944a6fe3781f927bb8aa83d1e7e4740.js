
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1,10,-9223372036854775808,512,3];
FuzzerInjectionPoint(2);
const v1 = [-16,36734,-2042238331,-43117,7,-526063823,-1353729957,-1];
FuzzerInjectionPoint(3);
try { v1.toSorted(v0); } catch (e) {}
FuzzerInjectionPoint(4);
Float32Array.prototype;
FuzzerInjectionPoint(5);