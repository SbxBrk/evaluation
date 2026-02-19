
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return Math.clz32(Math);
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C3 {

    constructor(a5, a6) {
FuzzerInjectionPoint(6);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(7);
        f1();
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
new C3();
FuzzerInjectionPoint(11);
const v9 = new C3();
FuzzerInjectionPoint(12);
const t11 = v9.constructor;
FuzzerInjectionPoint(13);
new t11(v9);