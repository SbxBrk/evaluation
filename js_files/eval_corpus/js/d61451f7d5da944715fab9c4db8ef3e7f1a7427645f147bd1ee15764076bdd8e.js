
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = Int8Array * Int8Array;
FuzzerInjectionPoint(3);
    const v5 = v4 / v4;
FuzzerInjectionPoint(4);
    eval();
FuzzerInjectionPoint(5);
    const v8 = {};
FuzzerInjectionPoint(6);
    v8.a = v5;
FuzzerInjectionPoint(7);
    return v8;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v9 = f0();
FuzzerInjectionPoint(10);
class C10 {

    constructor(a12, a13) {
FuzzerInjectionPoint(12);
        this.e();
FuzzerInjectionPoint(13);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
    }

    e = f0;

}
FuzzerInjectionPoint(17);
new C10(C10, C10);
FuzzerInjectionPoint(18);
new C10(C10, v9);