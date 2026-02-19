
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 9007199254740992n * 9007199254740992n;
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v3 = v1.toString();
FuzzerInjectionPoint(4);
    v1 == v3;
FuzzerInjectionPoint(5);
    return v3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2.toString = f2;
FuzzerInjectionPoint(8);
f2.toString(f2, f2, 9007199254740992n, v1, f2);
FuzzerInjectionPoint(9);