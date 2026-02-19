
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    let [,,v5] = ("function").slice("function");
FuzzerInjectionPoint(3);
    return f0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C6 {

    constructor(a8, a9) {
FuzzerInjectionPoint(7);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(8);
        f0();
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
new C6();
FuzzerInjectionPoint(12);
const v12 = new C6();
FuzzerInjectionPoint(13);
const t12 = v12.constructor;
FuzzerInjectionPoint(14);
new t12(v12, v12, C6);