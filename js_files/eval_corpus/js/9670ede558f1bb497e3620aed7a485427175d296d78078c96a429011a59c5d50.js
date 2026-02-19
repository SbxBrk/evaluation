
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v2 = new Int32Array(C0);
FuzzerInjectionPoint(4);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
    for (const v7 in C0) {
FuzzerInjectionPoint(6);
        v2[v7];
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return v2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v9 = f3(v2, f3, C0);
FuzzerInjectionPoint(11);
f3(v9, v9, f3);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(13);
f3(v9, C0, v9);