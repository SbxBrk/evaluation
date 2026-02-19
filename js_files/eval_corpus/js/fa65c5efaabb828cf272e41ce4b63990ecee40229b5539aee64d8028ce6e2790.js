
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [220977.31185610103,-Infinity];
FuzzerInjectionPoint(2);
v0[0] = v0;
FuzzerInjectionPoint(3);
const v1 = v0.toLocaleString();
FuzzerInjectionPoint(4);
const v3 = Float32Array.constructor;
FuzzerInjectionPoint(5);
try { v3(v1); } catch (e) {}
FuzzerInjectionPoint(6);