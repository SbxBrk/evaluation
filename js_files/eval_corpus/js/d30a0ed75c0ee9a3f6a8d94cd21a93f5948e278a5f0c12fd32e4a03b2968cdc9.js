
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return ("function").slice().charAt(a2);
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v7 = f0(f0(), f0);
FuzzerInjectionPoint(5);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(7);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(8);
        f0();
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
const v13 = new C8(f0, f0);
FuzzerInjectionPoint(12);
const v14 = v13.constructor;
FuzzerInjectionPoint(13);
new v14(v7, v14, v14, v7, v14);