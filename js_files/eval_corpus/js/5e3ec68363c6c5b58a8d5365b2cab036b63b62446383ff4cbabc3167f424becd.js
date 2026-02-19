
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Object.seal(Int32Array);
FuzzerInjectionPoint(2);
([33178,-1538714954,-536870912,288788482,-4096]).indexOf.call(Int32Array);
FuzzerInjectionPoint(3);