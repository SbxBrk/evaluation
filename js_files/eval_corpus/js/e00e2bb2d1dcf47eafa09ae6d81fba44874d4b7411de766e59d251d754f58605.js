
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    function f4() {
FuzzerInjectionPoint(5);
        return a3;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    [f4,null];
FuzzerInjectionPoint(8);
    a2[16] = a2;
FuzzerInjectionPoint(9);
    const v9 = {

        set e(a8) {
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    return v9;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1(C0);
FuzzerInjectionPoint(16);
class C11 {

    constructor(a13, a14) {
FuzzerInjectionPoint(18);
        f1(this);
FuzzerInjectionPoint(19);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(20);
        f1(this);
FuzzerInjectionPoint(21);
    }

}
FuzzerInjectionPoint(23);
new C11();