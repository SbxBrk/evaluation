
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = new Map();
FuzzerInjectionPoint(3);
    v5.get(256);
FuzzerInjectionPoint(4);
    return 256;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1();
FuzzerInjectionPoint(7);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(9);
        this.e(a11);
FuzzerInjectionPoint(10);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
    }

    e = f1;

}
FuzzerInjectionPoint(14);
const v13 = new C8();
FuzzerInjectionPoint(15);
const t14 = v13.constructor;
FuzzerInjectionPoint(16);
new t14();