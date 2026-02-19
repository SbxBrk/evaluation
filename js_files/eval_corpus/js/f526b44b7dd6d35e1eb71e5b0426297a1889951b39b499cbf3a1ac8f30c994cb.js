
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        f0.prototype &= BigInt64Array instanceof f0;
FuzzerInjectionPoint(4);
    } catch(e3) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return f0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v4 = f0();
FuzzerInjectionPoint(9);
class C5 {

    e = v4;

    constructor(a7, a8) {
FuzzerInjectionPoint(12);
        const t11 = this.e;
FuzzerInjectionPoint(13);
        t11(this);
FuzzerInjectionPoint(14);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
new C5(v4, v4);
FuzzerInjectionPoint(18);
new C5();