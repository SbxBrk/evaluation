
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-10,1];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    let v4 = 9007199254740992n * ~9007199254740992n;
FuzzerInjectionPoint(4);
    v4++;
FuzzerInjectionPoint(5);
    return v4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v0.toString = f1;
FuzzerInjectionPoint(8);
constructor().parseInt(v0);
FuzzerInjectionPoint(9);