
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(2);
    function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
        function f7(a8, a9, a10) {
FuzzerInjectionPoint(4);
            const v13 = {

                set c(a12) {
FuzzerInjectionPoint(6);
                },

            };
FuzzerInjectionPoint(8);
            return "Wa7Sk";
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        let v14;
FuzzerInjectionPoint(11);
        try { v14 = f7(129, f7, 129); } catch (e) {}
FuzzerInjectionPoint(12);
        const t11 = 13;
FuzzerInjectionPoint(13);
        t11.b = 129 / v14;
FuzzerInjectionPoint(14);
        return a3;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(17);
    f2();
FuzzerInjectionPoint(18);
}