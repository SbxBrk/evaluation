
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C4 extends F0 {

}
FuzzerInjectionPoint(6);
function f5(a6, a7) {
FuzzerInjectionPoint(7);
    return Math.atanh(C4);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f5(C4, C4);
FuzzerInjectionPoint(10);
class C11 {

    constructor(a13, a14) {
FuzzerInjectionPoint(12);
        f5(C11, this);
FuzzerInjectionPoint(13);
        %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(14);
        f5(C4, C4);
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
new C11();
FuzzerInjectionPoint(18);
new C11(f5, C4);