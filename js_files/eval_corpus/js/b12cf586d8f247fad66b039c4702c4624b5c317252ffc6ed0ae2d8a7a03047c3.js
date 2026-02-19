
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
        return f4;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    [f4];
FuzzerInjectionPoint(8);
    a2[16] = a2;
FuzzerInjectionPoint(9);
    return a2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v6 = f1(C0);
FuzzerInjectionPoint(12);
class C7 {

    constructor(a9, a10) {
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
new C7(v6, C7);