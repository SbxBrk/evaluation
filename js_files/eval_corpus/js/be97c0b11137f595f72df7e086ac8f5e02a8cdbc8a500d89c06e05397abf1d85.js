
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    try { a4(); } catch (e) {}
FuzzerInjectionPoint(5);
    a4.propertyIsEnumerable(f2, f2, C1);
FuzzerInjectionPoint(6);
    const v7 = {};
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2(C1, C1);
FuzzerInjectionPoint(9);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(11);
        this.e(a12, a12);
FuzzerInjectionPoint(12);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(13);
    }

    e = f2;

}
FuzzerInjectionPoint(16);
new C9(C1, 16n);
FuzzerInjectionPoint(17);
new C9(C9, f2);