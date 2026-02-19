
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = new Map(a2);
FuzzerInjectionPoint(3);
    return v5.has(11405);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f1();
FuzzerInjectionPoint(6);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(8);
        this.e(a11, a10, this, a10, C8);
FuzzerInjectionPoint(9);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
    }

    e = f1;

}
FuzzerInjectionPoint(13);
new C8();
FuzzerInjectionPoint(14);
new C8();