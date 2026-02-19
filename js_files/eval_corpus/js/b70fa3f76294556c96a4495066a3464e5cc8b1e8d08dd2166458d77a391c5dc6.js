
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    Math.log1p(v0);
FuzzerInjectionPoint(4);
    return v0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1(v0, f1);
FuzzerInjectionPoint(7);
class C7 {

    constructor(a9, a10) {
FuzzerInjectionPoint(9);
        const t8 = this.e;
FuzzerInjectionPoint(10);
        t8();
FuzzerInjectionPoint(11);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
    }

    e = f1;

}
FuzzerInjectionPoint(15);
new C7();
FuzzerInjectionPoint(16);
new C7();
FuzzerInjectionPoint(17);
new C7();