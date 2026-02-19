
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    Map.isPrototypeOf();
FuzzerInjectionPoint(3);
    return f1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v5 = f1(f1, f1);
FuzzerInjectionPoint(6);
class C6 {

    constructor(a8, a9) {
FuzzerInjectionPoint(8);
        %OptimizeFunctionOnNextCall(this.e(Map, a9, Map, Map));
FuzzerInjectionPoint(9);
    }

    e = f1;

}
FuzzerInjectionPoint(12);
new C6(v5, v5);
FuzzerInjectionPoint(13);
new C6();