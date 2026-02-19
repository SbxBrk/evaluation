
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(3);
        const v5 = [255,536870889,-2147483648,-11];
FuzzerInjectionPoint(4);
        function f6(a7, a8) {
FuzzerInjectionPoint(5);
            function f9(a10, a11) {
FuzzerInjectionPoint(6);
                function f13(a14, a15, a16) {
FuzzerInjectionPoint(7);
                    const v17 = {};
FuzzerInjectionPoint(8);
                    return `bigint${v17}-2${v17}x4Mx${4294967296}Osvx${f6}sticky${4294967296}object${v17}QZ${v5}-4096${a11}object`;
FuzzerInjectionPoint(9);
                }
FuzzerInjectionPoint(10);
                f13(f9, f13());
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            f9();
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        f6();
FuzzerInjectionPoint(15);
        %OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f3();
FuzzerInjectionPoint(19);