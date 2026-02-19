
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [9007199254740990,-26851,16,5,-16366,128,-1225125554,-2147483647,9,1293662052];
FuzzerInjectionPoint(2);
const v3 = new Int8Array(2964);
FuzzerInjectionPoint(3);
v3.set(v0);
FuzzerInjectionPoint(4);
v3.toSorted();
FuzzerInjectionPoint(5);