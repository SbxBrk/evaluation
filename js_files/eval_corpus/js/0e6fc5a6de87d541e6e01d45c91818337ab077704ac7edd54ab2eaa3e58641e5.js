
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [268435456,1029167494,268435456,-1,-5163,1000];
FuzzerInjectionPoint(2);
v1[3] = v1;
FuzzerInjectionPoint(3);
v1.length = 3698;
FuzzerInjectionPoint(4);
v1.indexOf(-571.8939672710521, v1);
FuzzerInjectionPoint(5);