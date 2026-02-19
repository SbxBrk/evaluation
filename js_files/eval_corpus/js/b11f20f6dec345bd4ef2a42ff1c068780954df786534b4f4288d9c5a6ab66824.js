
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [13,536870887,-1,747125564,0,4294967295,-42175,6,1073741824,1073741824];
FuzzerInjectionPoint(2);
const v1 = [268435456,1029167494,268435456,-1,-5163,1000];
FuzzerInjectionPoint(3);
v1.indexOf(v0, v1);
FuzzerInjectionPoint(4);