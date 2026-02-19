
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        for (let [i14, i15] = (() => {
FuzzerInjectionPoint(4);
                class C3 {

                }
FuzzerInjectionPoint(6);
                const v5 = new Int32Array();
FuzzerInjectionPoint(7);
                function f6(a7, a8, a9) {
FuzzerInjectionPoint(8);
                    for (const v10 in C3) {
FuzzerInjectionPoint(9);
                        v5[v10];
FuzzerInjectionPoint(10);
                    }
FuzzerInjectionPoint(11);
                }
FuzzerInjectionPoint(12);
                f6();
FuzzerInjectionPoint(13);
                return [15, 0];
FuzzerInjectionPoint(14);
            })();

            (() => {
FuzzerInjectionPoint(16);
                const v16 = i15 % i15;
FuzzerInjectionPoint(17);
                i14 !== i14;
FuzzerInjectionPoint(18);
                return v16;
FuzzerInjectionPoint(19);
            })();

            ) {
FuzzerInjectionPoint(21);
        }
FuzzerInjectionPoint(22);
        return f0;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    f2();
FuzzerInjectionPoint(25);
    f2();
FuzzerInjectionPoint(26);
    %OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(27);
    f2();
FuzzerInjectionPoint(28);
    return f0;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f0();
FuzzerInjectionPoint(31);
f0();