
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        try { Uint8ClampedArray.apply(Uint8ClampedArray, arguments); } catch (e) {}
FuzzerInjectionPoint(4);
        function f6(a7, a8, a9) {
FuzzerInjectionPoint(5);
            return a9;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        return 4;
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