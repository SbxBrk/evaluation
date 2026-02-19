
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    try { a1(); } catch (e) {}
FuzzerInjectionPoint(3);
    const v6 = 2147483648n ^ 2147483648n;
FuzzerInjectionPoint(4);
    class C7 {

    }
FuzzerInjectionPoint(6);
    return C7.bind(v6);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0(f0);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0();