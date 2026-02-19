
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = -571.8939672710521;
FuzzerInjectionPoint(2);
v1 |= -8.19399431816722;
FuzzerInjectionPoint(3);
const v2 = [268435456,1029167494,268435456,-1,-5163,1000];
FuzzerInjectionPoint(4);
v2.length = 3698;
FuzzerInjectionPoint(5);
v2.indexOf(v1, v2);
FuzzerInjectionPoint(6);