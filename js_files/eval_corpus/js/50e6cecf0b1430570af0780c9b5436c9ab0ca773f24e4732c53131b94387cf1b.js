
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-10,1];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    return 9007199254740992n * ~9007199254740992n;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v0.toString = f1;
FuzzerInjectionPoint(6);
constructor(constructor, constructor, constructor, f1).parseInt(v0);
FuzzerInjectionPoint(7);