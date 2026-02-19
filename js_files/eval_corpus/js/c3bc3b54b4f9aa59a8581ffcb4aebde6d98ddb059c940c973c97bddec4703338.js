
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        function f9() {
FuzzerInjectionPoint(4);
            for (let i11 = 15, i12 = 0;

                (() => {
FuzzerInjectionPoint(6);
                    const v13 = i12 % i12;
FuzzerInjectionPoint(7);
                    i11 !== i11;
FuzzerInjectionPoint(8);
                    return v13;
FuzzerInjectionPoint(9);
                })();

                ) {
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            return f9;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        const v19 = f9();
FuzzerInjectionPoint(15);
        const v20 = {};
FuzzerInjectionPoint(16);
        `bigint${v20}-2${v20}x4Mx${4294967296}Osvx`;
FuzzerInjectionPoint(17);
        return v19;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    f4(a2, f4, f4);
FuzzerInjectionPoint(20);
    return f4();
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
const v24 = f0();
FuzzerInjectionPoint(23);
f0(v24, v24);
FuzzerInjectionPoint(24);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(25);
f0();