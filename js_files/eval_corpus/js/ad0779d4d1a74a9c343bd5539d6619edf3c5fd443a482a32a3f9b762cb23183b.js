
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    const v4 = a3.propertyIsEnumerable();
FuzzerInjectionPoint(5);
    a3[16];
FuzzerInjectionPoint(6);
    a3[16] = a3;
FuzzerInjectionPoint(7);
    const v6 = {};
FuzzerInjectionPoint(8);
    const v7 = [v6,v6,v6];
FuzzerInjectionPoint(9);
    v7.slice(v7, v4);
FuzzerInjectionPoint(10);
    return v6;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v9 = f1(C0, C0);
FuzzerInjectionPoint(13);
class C10 {

    constructor(a12, a13) {
FuzzerInjectionPoint(15);
        this.e(a12, this);
FuzzerInjectionPoint(16);
        f1(this, v9);
FuzzerInjectionPoint(17);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(18);
    }

    e = f1;

}
FuzzerInjectionPoint(21);
new C10(C10, f1);
FuzzerInjectionPoint(22);
new C10(C10, C10);