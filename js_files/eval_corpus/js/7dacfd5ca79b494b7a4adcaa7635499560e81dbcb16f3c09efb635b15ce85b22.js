
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2, a3) {
FuzzerInjectionPoint(3);
    }

}
FuzzerInjectionPoint(5);
const v5 = new Int32Array(C0);
FuzzerInjectionPoint(6);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(7);
    for (const v10 in a8) {
FuzzerInjectionPoint(8);
        v5[v10];
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return v5;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v12 = f6(f6, v5, Int32Array);
FuzzerInjectionPoint(13);
f6(v12, v12);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(15);
f6();