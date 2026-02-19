
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [46713,4,1024,4294967297,986286463,-9007199254740992,-1697231410,536870888,-4294967297,16];
FuzzerInjectionPoint(2);
const v3 = new Int16Array(128);
FuzzerInjectionPoint(3);
v3.set(v0);
FuzzerInjectionPoint(4);
v3["sort"]().toSorted();
FuzzerInjectionPoint(5);