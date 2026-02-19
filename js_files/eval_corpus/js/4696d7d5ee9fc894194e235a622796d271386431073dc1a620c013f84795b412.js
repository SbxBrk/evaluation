
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = new Uint8ClampedArray();
FuzzerInjectionPoint(3);
    function f3() {
FuzzerInjectionPoint(4);
        return f0;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f4(a5) {
FuzzerInjectionPoint(7);
        return a5;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    Object.defineProperty(v2, "valueOf", { configurable: true, enumerable: true, get: f3, set: f4 });
FuzzerInjectionPoint(10);
    v2[0];
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);