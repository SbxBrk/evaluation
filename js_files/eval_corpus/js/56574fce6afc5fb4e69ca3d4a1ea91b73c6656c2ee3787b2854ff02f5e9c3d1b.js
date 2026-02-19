
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        let v3 = Math.ceil(v1);
FuzzerInjectionPoint(4);
        v3 %= v1;
FuzzerInjectionPoint(5);
        try { Math.o(); } catch (e) {}
FuzzerInjectionPoint(6);
        v3 - v3;
FuzzerInjectionPoint(7);
        function f6(a7, a8) {
FuzzerInjectionPoint(8);
            return { g: v1 };
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0());
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);