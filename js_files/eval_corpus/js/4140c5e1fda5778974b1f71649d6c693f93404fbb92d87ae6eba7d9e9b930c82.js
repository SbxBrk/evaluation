
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [4,-4294967295,-65536,-1987649812,5,-360556076,536870888,-60887,-9007199254740990];
FuzzerInjectionPoint(2);
const v3 = new Int8Array(2964);
FuzzerInjectionPoint(3);
const v4 = v3.set(v0);
FuzzerInjectionPoint(4);
v3.toSorted(v4).sort(v4);
FuzzerInjectionPoint(5);