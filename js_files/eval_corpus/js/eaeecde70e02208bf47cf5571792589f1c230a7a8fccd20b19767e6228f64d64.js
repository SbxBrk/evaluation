
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(3);
    const v4 = v3[0];
FuzzerInjectionPoint(4);
    function f5() {
FuzzerInjectionPoint(5);
        return Uint8ClampedArray;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    function f6(a7) {
FuzzerInjectionPoint(8);
        return f6;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    Object.defineProperty(v3, "valueOf", { get: f5, set: f6 });
FuzzerInjectionPoint(11);
    v3[0] = v4;
FuzzerInjectionPoint(12);
    return f5;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);