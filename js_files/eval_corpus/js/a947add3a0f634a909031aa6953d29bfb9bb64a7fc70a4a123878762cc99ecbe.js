
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    for (const v6 in C0) {
FuzzerInjectionPoint(5);
        Int32Array[v6].arguments;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return Int32Array;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);
const v10 = f2();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(12);
f2(v10, C0, C0);