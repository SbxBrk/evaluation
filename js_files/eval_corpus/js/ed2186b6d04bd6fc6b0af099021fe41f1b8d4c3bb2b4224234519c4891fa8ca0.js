
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8ClampedArray(229);
FuzzerInjectionPoint(2);
const v6 = new Proxy([4096,13,1024,129,1199911847,10,-11,9], v3);
FuzzerInjectionPoint(3);
v6[7] = 3118;
FuzzerInjectionPoint(4);