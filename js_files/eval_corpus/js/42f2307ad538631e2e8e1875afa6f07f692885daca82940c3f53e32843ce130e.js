
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v5 = -4294967295 >>> -4294967295;
FuzzerInjectionPoint(3);
    function f6(a7) {
FuzzerInjectionPoint(4);
        const v8 = {};
FuzzerInjectionPoint(5);
        v5 &= 0 % v8;
FuzzerInjectionPoint(6);
        try { v8(f6); } catch (e) {}
FuzzerInjectionPoint(7);
        return f0;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f6();
FuzzerInjectionPoint(10);
    return -4294967295;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);