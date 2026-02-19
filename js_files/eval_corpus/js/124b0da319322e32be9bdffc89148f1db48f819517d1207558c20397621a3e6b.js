
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = Math.asin(a1);
FuzzerInjectionPoint(3);
    v4 ^ v4;
FuzzerInjectionPoint(4);
    return a1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f0(f0, f0);
FuzzerInjectionPoint(7);
class C7 {

    constructor(a9, a10) {
FuzzerInjectionPoint(9);
        const t8 = this.e;
FuzzerInjectionPoint(10);
        t8();
FuzzerInjectionPoint(11);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
    }

    e = f0;

}
FuzzerInjectionPoint(15);
const v13 = new C7(f0, f0);
FuzzerInjectionPoint(16);
new C7(v13, f0);