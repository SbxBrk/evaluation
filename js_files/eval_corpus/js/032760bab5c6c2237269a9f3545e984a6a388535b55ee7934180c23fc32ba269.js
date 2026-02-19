
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
    } catch(e3) {
FuzzerInjectionPoint(4);
        Uint8ClampedArray - -5.0;
FuzzerInjectionPoint(5);
    } finally {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return a1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0(f0, f0);
FuzzerInjectionPoint(10);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(12);
        const t11 = this.e;
FuzzerInjectionPoint(13);
        t11();
FuzzerInjectionPoint(14);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
    }

    e = f0;

}
FuzzerInjectionPoint(18);
const v14 = new C8(C8, C8);
FuzzerInjectionPoint(19);
new C8(v14, C8);