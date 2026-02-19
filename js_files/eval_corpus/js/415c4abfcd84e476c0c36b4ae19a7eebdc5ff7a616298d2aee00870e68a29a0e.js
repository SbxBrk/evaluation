
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5) {
FuzzerInjectionPoint(3);
        function f9(a10, a11, a12) {
FuzzerInjectionPoint(4);
            a12.trimStart(a12, a10, a10, a10, a3);
FuzzerInjectionPoint(5);
            const v19 = {

                p(a15) {
FuzzerInjectionPoint(7);
                    return a10;
FuzzerInjectionPoint(8);
                },

                m(a17, a18) {
FuzzerInjectionPoint(10);
                    return f0;
FuzzerInjectionPoint(11);
                },

            };
FuzzerInjectionPoint(13);
            return a11;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        const v20 = f9("boolean", "bigint", "bigint");
FuzzerInjectionPoint(16);
        class C21 {

            constructor(a23, a24, a25, a26) {
FuzzerInjectionPoint(18);
                %OptimizeMaglevOnNextCall(f9);
FuzzerInjectionPoint(19);
                f9(new.target, "536870889", "bigint");
FuzzerInjectionPoint(20);
            }

        }
FuzzerInjectionPoint(22);
        new C21("536870889", "536870889", v20);
FuzzerInjectionPoint(23);
        return "536870889";
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(26);
    f4(f0);
FuzzerInjectionPoint(27);
    return f4;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f0(f0, f0, f0);
FuzzerInjectionPoint(30);
f0();