
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v7 = 0 & 0.0;
FuzzerInjectionPoint(3);
    new Uint8Array();
FuzzerInjectionPoint(4);
    const v10 = 0 >>> v7;
FuzzerInjectionPoint(5);
    const v11 = Math.acosh(v10);
FuzzerInjectionPoint(6);
    Math.pow(-9007199254740991, f0);
FuzzerInjectionPoint(7);
    function f14(a15, a16, a17) {
FuzzerInjectionPoint(8);
        return v11;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return v10;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0(f0, f0, f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);