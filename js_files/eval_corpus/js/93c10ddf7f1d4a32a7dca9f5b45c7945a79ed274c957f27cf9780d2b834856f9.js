
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ([33178,-1538714954,-536870912,288788482,-4096]).indexOf;
FuzzerInjectionPoint(2);
v2[0] = -51074;
FuzzerInjectionPoint(3);
v2.call(v2);
FuzzerInjectionPoint(4);