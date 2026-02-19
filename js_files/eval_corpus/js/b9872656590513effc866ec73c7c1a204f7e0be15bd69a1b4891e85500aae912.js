
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 extends C0 {

    constructor(a3, a4) {
FuzzerInjectionPoint(5);
        return a3;
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
function f5(a6, a7) {
FuzzerInjectionPoint(9);
    const t8 = ({ e: C1, g: a7 }).e;
FuzzerInjectionPoint(10);
    new t8(a7);
FuzzerInjectionPoint(11);
    return a6;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v11 = f5(C1, f5);
FuzzerInjectionPoint(14);
f5(C0, v11);
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(16);
f5(f5, v11);