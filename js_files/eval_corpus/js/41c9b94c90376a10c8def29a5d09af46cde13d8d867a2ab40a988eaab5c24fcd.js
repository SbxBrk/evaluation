
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = [11,-46062,11,8402];
FuzzerInjectionPoint(3);
    v1--;
FuzzerInjectionPoint(4);
    function f3(a4) {
FuzzerInjectionPoint(5);
        const v11 = {

            o(a6, a7, a8, a9) {
FuzzerInjectionPoint(7);
                f3(a4);
FuzzerInjectionPoint(8);
                return a8;
FuzzerInjectionPoint(9);
            },

        };
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    try { f3(); } catch (e) {}
FuzzerInjectionPoint(13);
    f3();
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();