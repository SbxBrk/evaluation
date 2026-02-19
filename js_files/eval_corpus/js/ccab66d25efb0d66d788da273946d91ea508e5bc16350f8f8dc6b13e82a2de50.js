
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    class C3 {

    }
FuzzerInjectionPoint(4);
    function f4(a5) {
FuzzerInjectionPoint(5);
        Object.defineProperty(Int32Array, 11, { writable: true, configurable: true, value: C3 });
FuzzerInjectionPoint(6);
        return C3;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    try { Float32Array.apply(447, 41148); } catch (e) {}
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