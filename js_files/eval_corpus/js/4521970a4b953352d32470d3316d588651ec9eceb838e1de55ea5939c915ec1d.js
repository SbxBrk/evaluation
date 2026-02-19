
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array();
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    v2[6] = 104;
FuzzerInjectionPoint(4);
    return a4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C5 {

    constructor(a7, a8) {
FuzzerInjectionPoint(8);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(9);
        f3(this);
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
new C5();
FuzzerInjectionPoint(13);
new C5();