
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = ~9007199254740992n;
FuzzerInjectionPoint(2);
const v2 = v1--;
FuzzerInjectionPoint(3);
v1--;
FuzzerInjectionPoint(4);
const t3 = constructor(9007199254740992n, constructor, 9007199254740992n, v2).Number;
FuzzerInjectionPoint(5);
t3(v1);
FuzzerInjectionPoint(6);