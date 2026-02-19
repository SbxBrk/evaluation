
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-455.42421195048814];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    a3 ?? ((a3 ?? a3) ?? f1);
FuzzerInjectionPoint(4);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(5);
        const v12 = { ...f8 };
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v17 = {

        [a2](a14, a15) {
FuzzerInjectionPoint(9);
            try { this.undefined(v0); } catch (e) {}
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    v17.undefined();
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(17);
f1();