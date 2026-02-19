
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /a\b!/vsi;
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    return (v0 >>> "xvnXh") % a3;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C7 {

    constructor(a9, a10) {
FuzzerInjectionPoint(7);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(8);
        f1();
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
const v12 = new C7();
FuzzerInjectionPoint(12);
new C7(v12, v12);