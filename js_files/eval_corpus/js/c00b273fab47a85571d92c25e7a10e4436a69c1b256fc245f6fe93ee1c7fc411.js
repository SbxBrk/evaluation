
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        Math.log1p(1e-15);
FuzzerInjectionPoint(4);
        const v10 = gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(5);
        try { v10.constructor(); } catch (e) {}
FuzzerInjectionPoint(6);
        const v13 = new Uint8ClampedArray(544);
FuzzerInjectionPoint(7);
        v13[436] = v13;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);