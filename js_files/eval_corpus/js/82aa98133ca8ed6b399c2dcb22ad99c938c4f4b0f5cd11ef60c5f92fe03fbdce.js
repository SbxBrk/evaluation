
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Reflect.construct(URIError, URIError, Uint16Array);
FuzzerInjectionPoint(2);
try { v3.toReversed(); } catch (e) {}
FuzzerInjectionPoint(3);