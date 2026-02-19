
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        function f8(a9, a10, a11) {
FuzzerInjectionPoint(4);
            function f12(a13, a14, a15) {
FuzzerInjectionPoint(5);
                function f16(a17, a18, a19) {
FuzzerInjectionPoint(6);
                    class C20 {

                    }
FuzzerInjectionPoint(8);
                    `bigint${Math}b${C20}boolean`;
FuzzerInjectionPoint(9);
                }
FuzzerInjectionPoint(10);
                f16();
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            f12(f12, f12(f12, f12));
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        const v26 = f8();
FuzzerInjectionPoint(15);
        f8(v26, f8, v26);
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f4();
FuzzerInjectionPoint(18);
    %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);
f0();