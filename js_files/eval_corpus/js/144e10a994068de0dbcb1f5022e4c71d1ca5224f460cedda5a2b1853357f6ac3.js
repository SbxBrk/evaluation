
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(40340);
FuzzerInjectionPoint(2);
const v4 = ([3.0,-Infinity,300.92769714820565]).join();
FuzzerInjectionPoint(3);
try { v4.search(v2); } catch (e) {}
FuzzerInjectionPoint(4);