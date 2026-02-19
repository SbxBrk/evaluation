
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    for (const v4 in C0) {
FuzzerInjectionPoint(5);
        Math.asinh(v4);
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v6 = { 3: a3 };
FuzzerInjectionPoint(8);
    return a3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f2(f2);
FuzzerInjectionPoint(11);
f2(Math);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(13);
f2();