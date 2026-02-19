
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(3);
    class C7 extends Set {

        [v6] = v6;

    }
FuzzerInjectionPoint(6);
    "-12224" in C7;
FuzzerInjectionPoint(7);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(8);
        function f9() {
FuzzerInjectionPoint(9);
            const v12 = {

                set b(a11) {
FuzzerInjectionPoint(11);
                },

            };
FuzzerInjectionPoint(13);
            return "-12224";
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        f9();
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    return a4;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f1("-12224", f1, "-12224");
FuzzerInjectionPoint(20);
const v15 = f1();
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(22);
f1(f1, f1, v15);