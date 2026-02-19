
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(229);
FuzzerInjectionPoint(2);
const v5 = new Proxy([4096,13,1024,129,1199911847,10,-11,9], v2);
FuzzerInjectionPoint(3);
try { v5.pop(); } catch (e) {}
FuzzerInjectionPoint(4);