
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3, a4) {
FuzzerInjectionPoint(5);
    class C6 extends WeakMap {

    }
FuzzerInjectionPoint(7);
    let v7;
FuzzerInjectionPoint(8);
    try { v7 = new C6(); } catch (e) {}
FuzzerInjectionPoint(9);
    return v7 || F0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v9 = f2();
FuzzerInjectionPoint(12);
class C10 {

    constructor(a12, a13) {
FuzzerInjectionPoint(14);
        this.e(C10, f2, a13, F0, a13);
FuzzerInjectionPoint(15);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(16);
    }

    e = f2;

}
FuzzerInjectionPoint(19);
new C10();
FuzzerInjectionPoint(20);
new C10(v9, C10);