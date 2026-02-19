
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
    const v6 = {

        set e(a5) {
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    return v6;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1(C0);
FuzzerInjectionPoint(12);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(14);
        f1(this);
FuzzerInjectionPoint(15);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(16);
        f1(this);
FuzzerInjectionPoint(17);
    }

}
FuzzerInjectionPoint(19);
new C8();
FuzzerInjectionPoint(20);
new C8();