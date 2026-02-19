
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-10,1];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    let v3 = ~9007199254740992n;
FuzzerInjectionPoint(4);
    v3--;
FuzzerInjectionPoint(5);
    v3--;
FuzzerInjectionPoint(6);
    return v3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v0.toString = f1;
FuzzerInjectionPoint(9);
constructor().parseInt(v0);
FuzzerInjectionPoint(10);