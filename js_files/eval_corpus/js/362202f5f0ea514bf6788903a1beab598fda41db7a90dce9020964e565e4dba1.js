
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = a2 - a2;
FuzzerInjectionPoint(3);
    v5 - v5;
FuzzerInjectionPoint(4);
    return f1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = f1();
FuzzerInjectionPoint(7);
function f8(a9, a10) {
FuzzerInjectionPoint(8);
    ({ a: v7 }).a(14n);
FuzzerInjectionPoint(9);
    return 14n;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v13 = f8(v7, f8);
FuzzerInjectionPoint(12);
class C14 {

    constructor(a16, a17) {
FuzzerInjectionPoint(14);
        this.e(a17, this);
FuzzerInjectionPoint(15);
        %OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(16);
    }

    e = f8;

}
FuzzerInjectionPoint(19);
new C14(14n, v13);
FuzzerInjectionPoint(20);
new C14(C14, C14);