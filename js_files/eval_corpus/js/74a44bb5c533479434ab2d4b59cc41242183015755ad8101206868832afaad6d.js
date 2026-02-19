
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(2);
const v2 = {};
FuzzerInjectionPoint(3);
v2.defineProperty = 305842441;
FuzzerInjectionPoint(4);
const v4 = new Proxy(v1, v2);
FuzzerInjectionPoint(5);
try { v4.unshift(); } catch (e) {}
FuzzerInjectionPoint(6);