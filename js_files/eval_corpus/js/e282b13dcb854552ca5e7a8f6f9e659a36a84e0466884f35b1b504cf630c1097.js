
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    with (C0) {
FuzzerInjectionPoint(5);
        Math.trunc();
FuzzerInjectionPoint(6);
        Math.cos();
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return f1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v7 = f1();
FuzzerInjectionPoint(11);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(13);
        const t12 = this.e;
FuzzerInjectionPoint(14);
        t12(this, a10, f1);
FuzzerInjectionPoint(15);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(16);
    }

    e = f1;

}
FuzzerInjectionPoint(19);
new C8(C8, v7);
FuzzerInjectionPoint(20);
new C8();