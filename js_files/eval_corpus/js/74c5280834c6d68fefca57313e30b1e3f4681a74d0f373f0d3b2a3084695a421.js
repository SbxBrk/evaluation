
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    const v7 = new Set(a5);
FuzzerInjectionPoint(5);
    let [v8] = v7;
FuzzerInjectionPoint(6);
    for (const v9 in C0) {
FuzzerInjectionPoint(7);
        Int32Array[v9].arguments;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return C0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(14);
f2();