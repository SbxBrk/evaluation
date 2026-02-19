
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-1450671709,-9007199254740992];
FuzzerInjectionPoint(2);
const v3 = [-4096,-1688731618,228650028,1539622838,-38556,-7];
FuzzerInjectionPoint(3);
v3[5] = 56800n;
FuzzerInjectionPoint(4);
v3.indexOf(5n, v2);
FuzzerInjectionPoint(5);