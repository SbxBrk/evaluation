
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 9007199254740992n * 9007199254740992n;
FuzzerInjectionPoint(2);
const v2 = [-10,1];
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    return v1 * ~9007199254740992n;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v2.toString = f3;
FuzzerInjectionPoint(7);
constructor().parseInt(v2);
FuzzerInjectionPoint(8);