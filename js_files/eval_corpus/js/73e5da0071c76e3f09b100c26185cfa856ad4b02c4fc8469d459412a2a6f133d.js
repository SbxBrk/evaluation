
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = ("p").constructor;
FuzzerInjectionPoint(2);
const v3 = new t0(-3115n);
FuzzerInjectionPoint(3);
try { new BigInt64Array(v3); } catch (e) {}
FuzzerInjectionPoint(4);