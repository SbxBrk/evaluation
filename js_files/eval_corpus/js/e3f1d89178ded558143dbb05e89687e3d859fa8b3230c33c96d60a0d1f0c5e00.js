
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2323,-65537,-65536,-12,-3];
FuzzerInjectionPoint(2);
v0[1] = v0;
FuzzerInjectionPoint(3);
v0.includes(-16887n, [-15,65536,-9223372036854775808]);
FuzzerInjectionPoint(4);