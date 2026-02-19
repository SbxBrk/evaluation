
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    class C5 extends Map {

    }
FuzzerInjectionPoint(6);
    const v6 = new C5();
FuzzerInjectionPoint(7);
    v6.has(a4);
FuzzerInjectionPoint(8);
    return {};
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v9 = f2();
FuzzerInjectionPoint(11);
const v10 = f2(v9, f2);
FuzzerInjectionPoint(12);
class C11 {

    constructor(a13, a14) {
FuzzerInjectionPoint(14);
        this.e(a14.constructor.freeze(C11));
FuzzerInjectionPoint(15);
        f2(C11, C11);
FuzzerInjectionPoint(16);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(17);
    }

    e = f2;

}
FuzzerInjectionPoint(20);
new C11(C1, v10);
FuzzerInjectionPoint(21);
const v20 = new C11(v9, v9);
FuzzerInjectionPoint(22);
const t21 = v20.e;
FuzzerInjectionPoint(23);
t21();