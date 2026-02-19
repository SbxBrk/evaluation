
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [1429948797,-12965583,-1765297828,-1105113881,127];
FuzzerInjectionPoint(2);
v1[7] = 9007199254740992;
FuzzerInjectionPoint(3);
const v2 = [-256,1166923293,-16,12761,-9840,1073741824];
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    const v6 = { __proto__: a5 };
FuzzerInjectionPoint(6);
    return 9007199254740992;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new Float32Array(696170010);
FuzzerInjectionPoint(9);
f3(v2, v1);
FuzzerInjectionPoint(10);
v1.push(~f3);
FuzzerInjectionPoint(11);