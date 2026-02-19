
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    try { a2.isPrototypeOf(a2); } catch (e) {}
FuzzerInjectionPoint(5);
    class C5 {

    }
FuzzerInjectionPoint(7);
    return C5[2147483647];
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1(C0);
FuzzerInjectionPoint(10);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(12);
        this.e(a10);
FuzzerInjectionPoint(13);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(14);
    }

    e = f1;

}
FuzzerInjectionPoint(17);
new C8(C0);
FuzzerInjectionPoint(18);
new C8(f1, C0);