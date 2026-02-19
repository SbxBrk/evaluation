
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    a2[16] = a2;
FuzzerInjectionPoint(5);
    class C6 {

        static [1542698282] = 1000000.0;

    }
FuzzerInjectionPoint(8);
    for (const v7 in C6) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return {};
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v9 = f1(C0);
FuzzerInjectionPoint(13);
class C10 {

    constructor(a12, a13) {
FuzzerInjectionPoint(15);
        this.e(a12);
FuzzerInjectionPoint(16);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(17);
    }

    e = f1;

}
FuzzerInjectionPoint(20);
new C10(C0);
FuzzerInjectionPoint(21);
new C10(v9);