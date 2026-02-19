
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        const v8 = %WasmStruct();
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    f4();
FuzzerInjectionPoint(6);
    function f10(a11, a12, a13) {
FuzzerInjectionPoint(7);
        const v17 = {

            [a11](a15, a16) {
FuzzerInjectionPoint(9);
            },

        };
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f10();
FuzzerInjectionPoint(13);
    f10();
FuzzerInjectionPoint(14);
    %OptimizeFunctionOnNextCall(f10);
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