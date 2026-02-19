
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 extends C0 {

    constructor(a3, a4) {
FuzzerInjectionPoint(5);
        const v6 = new Date();
FuzzerInjectionPoint(6);
        return v6;
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
function f7(a8, a9) {
FuzzerInjectionPoint(10);
    const t9 = ({ e: C1 }).e;
FuzzerInjectionPoint(11);
    new t9();
FuzzerInjectionPoint(12);
    return a8;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f7(C1, C1);
FuzzerInjectionPoint(15);
f7(C0, f7);
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(17);
f7();