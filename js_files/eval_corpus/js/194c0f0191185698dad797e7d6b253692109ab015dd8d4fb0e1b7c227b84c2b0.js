
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    with (Date) {
FuzzerInjectionPoint(5);
        Math.log2(C0);
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return a3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1(C0, f1);
FuzzerInjectionPoint(10);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(12);
        const v12 = this.e;
FuzzerInjectionPoint(13);
        v12(v12, f1, v12, v12, v12);
FuzzerInjectionPoint(14);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
    }

    e = f1;

}
FuzzerInjectionPoint(18);
new C8(C0, f1);
FuzzerInjectionPoint(19);
new C8(C0, C0);