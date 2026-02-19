
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int8Array(7);
FuzzerInjectionPoint(2);
try { Uint32Array.apply(Uint32Array, v3); } catch (e) {}
FuzzerInjectionPoint(3);
const v7 = new Date();
FuzzerInjectionPoint(4);
try { v7.setUTCDate(3n); } catch (e) {}
FuzzerInjectionPoint(5);