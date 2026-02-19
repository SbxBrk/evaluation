
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f5(a6, a7) {
FuzzerInjectionPoint(5);
    class C8 extends Map {

    }
FuzzerInjectionPoint(7);
    const v9 = new C8();
FuzzerInjectionPoint(8);
    v9.get(f1);
FuzzerInjectionPoint(9);
    return f5;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f5();
FuzzerInjectionPoint(12);
class C12 {

    constructor(a14, a15) {
FuzzerInjectionPoint(14);
        this.e();
FuzzerInjectionPoint(15);
        f5();
FuzzerInjectionPoint(16);
        %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(17);
    }

    e = f5;

}
FuzzerInjectionPoint(20);
new C12();
FuzzerInjectionPoint(21);
const v19 = new C12(C12, f1);
FuzzerInjectionPoint(22);
const t21 = v19.e;
FuzzerInjectionPoint(23);
t21();