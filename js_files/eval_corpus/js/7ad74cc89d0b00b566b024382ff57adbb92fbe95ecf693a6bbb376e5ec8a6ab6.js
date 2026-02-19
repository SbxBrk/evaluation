
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    for (const v4 of "execution") {
FuzzerInjectionPoint(3);
        function f6(a7, a8, a9) {
FuzzerInjectionPoint(4);
            for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(5);
                const v11 = ("55855").repeat(a2);
FuzzerInjectionPoint(6);
                v11.slice(v11);
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            return v4;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        f6(a2, f6, "55855");
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return "execution";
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