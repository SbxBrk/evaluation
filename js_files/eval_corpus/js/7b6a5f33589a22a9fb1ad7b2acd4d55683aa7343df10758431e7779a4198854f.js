
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int8Array(Int8Array, Int8Array);
FuzzerInjectionPoint(2);
function F3() {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    v1[0] = 934;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f5(a6, a7) {
FuzzerInjectionPoint(7);
    new F3();
FuzzerInjectionPoint(8);
    class C9 {

    }
FuzzerInjectionPoint(10);
    for (const v10 in C9) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return a7;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f5(f5, f5(F3, f5));
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(16);
f5(934, F3);