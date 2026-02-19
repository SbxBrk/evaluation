
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = d8.test;

const t1 = v4.FastCAPI;

const v6 = new t1();

v6.add_all_annotate_enforce_range(Uint8ClampedArray, 1791364875, v4, 128, v6);