
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        function f3(a4, a5) {
FuzzerInjectionPoint(4);
            with (Date) {
FuzzerInjectionPoint(5);
                let v8;
FuzzerInjectionPoint(6);
                try { v8 = Math.expm1("-1274381039"); } catch (e) {}
FuzzerInjectionPoint(7);
                const v9 = -v8;
FuzzerInjectionPoint(8);
                v9 * v9;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            return Date;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        f3();
FuzzerInjectionPoint(13);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return f0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);