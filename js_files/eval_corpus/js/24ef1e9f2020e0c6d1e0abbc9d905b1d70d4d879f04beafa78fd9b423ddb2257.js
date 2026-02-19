
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let i3 = 0, i4 = 10; i3;) {
FuzzerInjectionPoint(3);
        function f10(a11) {
FuzzerInjectionPoint(4);
            return f0;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        throw "Wasmlifting failed";
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f0());
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);