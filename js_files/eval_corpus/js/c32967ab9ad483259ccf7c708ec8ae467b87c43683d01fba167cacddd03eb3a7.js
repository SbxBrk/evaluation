
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    a3[16];
FuzzerInjectionPoint(5);
    return constructor(constructor);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v7 = f1(C0, C0);
FuzzerInjectionPoint(8);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(10);
        f1(this, v7);
FuzzerInjectionPoint(11);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
        f1(this, v7);
FuzzerInjectionPoint(13);
    }

}
FuzzerInjectionPoint(15);
new C8(C8, C8);