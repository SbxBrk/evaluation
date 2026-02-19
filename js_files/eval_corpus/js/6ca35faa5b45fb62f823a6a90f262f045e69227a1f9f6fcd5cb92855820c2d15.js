
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4(a5) {
FuzzerInjectionPoint(2);
    function f6(a7) {
FuzzerInjectionPoint(3);
        return 3947;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    a5.valueOf = f6;
FuzzerInjectionPoint(6);
    Uint16Array.toString = f6;
FuzzerInjectionPoint(7);
    const v8 = Uint16Array - a5;
FuzzerInjectionPoint(8);
    return v8 - v8;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f4(f4);
FuzzerInjectionPoint(11);
f4(Math);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(13);
f4("bigint");
FuzzerInjectionPoint(14);