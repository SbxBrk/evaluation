
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v4 = 1024;
FuzzerInjectionPoint(3);
    v4--;
FuzzerInjectionPoint(4);
    function f6(a7) {
FuzzerInjectionPoint(5);
        function f8() {
FuzzerInjectionPoint(6);
            for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            return f6;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        try { f8(); } catch (e) {}
FuzzerInjectionPoint(11);
        return v4;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    -f6();
FuzzerInjectionPoint(14);
    return f0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);