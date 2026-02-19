
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 9007199254740992n * 9007199254740992n;
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    let v3 = v1.toString();
FuzzerInjectionPoint(4);
    ++v3;
FuzzerInjectionPoint(5);
    v1 == v3;
FuzzerInjectionPoint(6);
    return v1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2.toString = f2;
FuzzerInjectionPoint(9);
f2.toString();
FuzzerInjectionPoint(10);