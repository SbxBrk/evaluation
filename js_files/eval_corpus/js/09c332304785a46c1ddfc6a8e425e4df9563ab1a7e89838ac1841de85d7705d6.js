
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
    } catch(e3) {
FuzzerInjectionPoint(4);
        class C4 {

        }
FuzzerInjectionPoint(6);
        return C4;
FuzzerInjectionPoint(7);
    } finally {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return a1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0(f0, f0);
FuzzerInjectionPoint(12);
class C6 {

    constructor(a8, a9) {
FuzzerInjectionPoint(14);
        const v10 = this.e;
FuzzerInjectionPoint(15);
        v10(this, v10);
FuzzerInjectionPoint(16);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
    }

    e = f0;

}
FuzzerInjectionPoint(20);
new C6();
FuzzerInjectionPoint(21);
new C6(C6, f0);