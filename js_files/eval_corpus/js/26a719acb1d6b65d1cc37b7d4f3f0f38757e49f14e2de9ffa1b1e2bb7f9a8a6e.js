
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(3);
        const v13 = {

            set c(a12) {
FuzzerInjectionPoint(5);
            },

        };
FuzzerInjectionPoint(7);
        return "Wa7Sk";
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    let v14;
FuzzerInjectionPoint(10);
    try { v14 = f7(); } catch (e) {}
FuzzerInjectionPoint(11);
    const t10 = 13;
FuzzerInjectionPoint(12);
    t10.b = 129 << v14;
FuzzerInjectionPoint(13);
    return 13;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f2(13, "Wa7Sk", "Wa7Sk");
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(18);
f2();