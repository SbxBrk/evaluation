
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Reflect.construct(URIError, [URIError,URIError,URIError], Uint16Array);
FuzzerInjectionPoint(2);