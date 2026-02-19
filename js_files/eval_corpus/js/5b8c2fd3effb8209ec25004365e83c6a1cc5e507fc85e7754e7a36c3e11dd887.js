
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    const v4 = a2.toString(a2, f1, a3, f1);
FuzzerInjectionPoint(5);
    const v5 = v4[2];
FuzzerInjectionPoint(6);
    class C6 {

    }
FuzzerInjectionPoint(8);
    v5.substring(v4, C0, C6, a3, f1);
FuzzerInjectionPoint(9);
    return v5;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v8 = f1(C0);
FuzzerInjectionPoint(12);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(14);
        this.e(this);
FuzzerInjectionPoint(15);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(16);
        f1(this);
FuzzerInjectionPoint(17);
    }

    e = f1;

}
FuzzerInjectionPoint(20);
new C9(f1, v8);