
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [11,-65537,-9007199254740990,4,1073741825,-4096];
FuzzerInjectionPoint(2);
const v2 = new Float64Array(v0);
FuzzerInjectionPoint(3);
const t2 = v2.constructor;
FuzzerInjectionPoint(4);
const v4 = new t2(v0);
FuzzerInjectionPoint(5);
new Uint32Array(v4);
FuzzerInjectionPoint(6);