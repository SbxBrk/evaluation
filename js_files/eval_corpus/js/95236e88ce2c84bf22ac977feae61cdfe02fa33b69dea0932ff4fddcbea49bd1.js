
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    return { e: a4 };
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v6 = f2(12, 12);
FuzzerInjectionPoint(5);
f2(-1886472799, -1886472799);
FuzzerInjectionPoint(6);
function f9() {
FuzzerInjectionPoint(7);
    v6[2264] ??= 4096;
FuzzerInjectionPoint(8);
    return f9;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f9();
FuzzerInjectionPoint(11);
f9();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(13);
f9();
FuzzerInjectionPoint(14);