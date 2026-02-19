
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = new C0();
FuzzerInjectionPoint(4);
function f2(a3, a4) {
FuzzerInjectionPoint(5);
    a3.propertyIsEnumerable(a4);
FuzzerInjectionPoint(6);
    a4.h;
FuzzerInjectionPoint(7);
    const v7 = {};
FuzzerInjectionPoint(8);
    v7.h = v7;
FuzzerInjectionPoint(9);
    return v7;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v8 = f2(C0, v1);
FuzzerInjectionPoint(12);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(14);
        const v13 = this.e;
FuzzerInjectionPoint(15);
        try { v13(a12, f2); } catch (e) {}
FuzzerInjectionPoint(16);
        this.e(a11, this);
FuzzerInjectionPoint(17);
        f2(this, v8);
FuzzerInjectionPoint(18);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(19);
    }

    e = f2;

}
FuzzerInjectionPoint(22);
new C9(C0, C0);
FuzzerInjectionPoint(23);
new C9(f2);