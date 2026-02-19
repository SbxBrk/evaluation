
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    for (let [i13, i14] = (() => {
FuzzerInjectionPoint(3);
            class C2 {

            }
FuzzerInjectionPoint(5);
            const v4 = new Int32Array();
FuzzerInjectionPoint(6);
            function f5(a6, a7, a8) {
FuzzerInjectionPoint(7);
                for (const v9 in C2) {
FuzzerInjectionPoint(8);
                    v4[v9];
FuzzerInjectionPoint(9);
                }
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            f5();
FuzzerInjectionPoint(12);
            return [15, 0];
FuzzerInjectionPoint(13);
        })();

        (() => {
FuzzerInjectionPoint(15);
            const v15 = i14 % i14;
FuzzerInjectionPoint(16);
            i13 !== i13;
FuzzerInjectionPoint(17);
            return v15;
FuzzerInjectionPoint(18);
        })();

        ) {
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    return 15;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f1();
FuzzerInjectionPoint(24);
f1();
FuzzerInjectionPoint(25);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(26);
f1();