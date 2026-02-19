
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint16Array(Uint16Array, Uint16Array);
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    for (const v3 of v1) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return f2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
class C4 {

    constructor(a6, a7) {
FuzzerInjectionPoint(9);
        f2();
FuzzerInjectionPoint(10);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
new C4();
FuzzerInjectionPoint(14);
new C4();
FuzzerInjectionPoint(15);
new C4();