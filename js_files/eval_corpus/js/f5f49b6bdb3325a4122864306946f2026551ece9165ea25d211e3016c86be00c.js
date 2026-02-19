
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 {

}
FuzzerInjectionPoint(5);
C1.valueOf = C0;
FuzzerInjectionPoint(6);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(7);
    for (const v7 in C1) {
FuzzerInjectionPoint(8);
        Int32Array[v7];
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return a6;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v9 = f3(f3, C0, Int32Array);
FuzzerInjectionPoint(13);
f3(v9, v9, C0);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(15);
f3();