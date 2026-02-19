
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1130392158,536870912,-4096,-5,-721699839,-536870912,-9007199254740990,-65535,536870887];
FuzzerInjectionPoint(2);
const v1 = [-9007199254740992,-46248,-1896482523,-50735,2147483649,-13,1414551380];
FuzzerInjectionPoint(3);
v1.roundingMode = v0;
FuzzerInjectionPoint(4);
const v2 = [-2147483647,45513,268435440,-366628631,-536870912];
FuzzerInjectionPoint(5);
try {
FuzzerInjectionPoint(6);
    v2.toLocaleString("number", v1);
FuzzerInjectionPoint(7);
} catch(e5) {
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);