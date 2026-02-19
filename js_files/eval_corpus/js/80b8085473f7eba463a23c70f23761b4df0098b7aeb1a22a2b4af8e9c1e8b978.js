
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        const v5 = ("0A").repeat();
FuzzerInjectionPoint(4);
        v5.slice(v5);
FuzzerInjectionPoint(5);
        return -4294967295;
FuzzerInjectionPoint(6);
    } catch(e7) {
FuzzerInjectionPoint(7);
    } finally {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return a2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(14);
        const t13 = this.e;
FuzzerInjectionPoint(15);
        t13(f0);
FuzzerInjectionPoint(16);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
    }

    e = f0;

}
FuzzerInjectionPoint(20);
const v15 = new C9(f0, C9);
FuzzerInjectionPoint(21);
f0(C9, v15);