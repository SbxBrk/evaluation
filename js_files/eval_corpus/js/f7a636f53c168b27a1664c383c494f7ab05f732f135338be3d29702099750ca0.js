
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    ("p").substr(a2);
FuzzerInjectionPoint(3);
    return f0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C5 {

    constructor(a7, a8) {
FuzzerInjectionPoint(7);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(8);
        f0();
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
const v10 = new C5();
FuzzerInjectionPoint(12);
const v11 = v10.constructor;
FuzzerInjectionPoint(13);
new v11(v11, f0, C5, v11, v10);
FuzzerInjectionPoint(14);
new C5();