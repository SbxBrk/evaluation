
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    Math.pow(Uint8Array);
FuzzerInjectionPoint(3);
    return f1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C6 {

    constructor(a8, a9) {
FuzzerInjectionPoint(7);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(8);
        f1();
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
new C6();
FuzzerInjectionPoint(12);
new C6(f1, C6);
FuzzerInjectionPoint(13);
new C6();