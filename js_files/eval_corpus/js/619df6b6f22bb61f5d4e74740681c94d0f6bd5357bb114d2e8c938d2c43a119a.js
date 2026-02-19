
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        Math.asin(Math);
FuzzerInjectionPoint(4);
        return -4294967295;
FuzzerInjectionPoint(5);
    } catch(e6) {
FuzzerInjectionPoint(6);
    } finally {
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v7 = f0(f0, f0);
FuzzerInjectionPoint(11);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(13);
        const t12 = this.e;
FuzzerInjectionPoint(14);
        t12(a10, v7, C8);
FuzzerInjectionPoint(15);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
    }

    e = f0;

}
FuzzerInjectionPoint(19);
new C8();
FuzzerInjectionPoint(20);
const v15 = new C8();
FuzzerInjectionPoint(21);
v15.e(v7);