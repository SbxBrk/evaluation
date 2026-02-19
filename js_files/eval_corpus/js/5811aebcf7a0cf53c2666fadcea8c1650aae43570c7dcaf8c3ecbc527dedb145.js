
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v3 = { ...f0 };
FuzzerInjectionPoint(3);
    return a1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f0[1] = f0;
FuzzerInjectionPoint(6);
class C4 {

    constructor(a6, a7) {
FuzzerInjectionPoint(8);
        f0(a7, f0);
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
new C4();