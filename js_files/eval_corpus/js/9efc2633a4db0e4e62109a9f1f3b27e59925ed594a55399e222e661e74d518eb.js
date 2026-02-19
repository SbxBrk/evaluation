
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = {};
FuzzerInjectionPoint(2);
const v3 = new SharedArrayBuffer(927, v2);
FuzzerInjectionPoint(3);
try { new Float32Array(v3, 927); } catch (e) {}
FuzzerInjectionPoint(4);
const v6 = v2.constructor;
FuzzerInjectionPoint(5);
try { v6.defineProperties(); } catch (e) {}
FuzzerInjectionPoint(6);