
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C5 {

        constructor(a7, a8, a9) {
FuzzerInjectionPoint(4);
            const v10 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(5);
            class C11 extends Set {

                [v10] = v10;

            }
FuzzerInjectionPoint(8);
        }

    }
FuzzerInjectionPoint(10);
    new C5(f0, f0, a2);
FuzzerInjectionPoint(11);
    function* f13(a14, a15, a16, a17) {
FuzzerInjectionPoint(12);
        return a3;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f13().forEach(f13);
FuzzerInjectionPoint(15);
    return Set;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v20 = f0();
FuzzerInjectionPoint(18);
const v21 = f0();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(20);
f0(v20, v21, v20);