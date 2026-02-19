
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(4);
        }
FuzzerInjectionPoint(5);
        function f6() {
FuzzerInjectionPoint(6);
            return f0;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        const v7 = [];
FuzzerInjectionPoint(9);
        class C8 extends f6 {

            static 268435441 = v7;

            get h() {
FuzzerInjectionPoint(12);
                f6();
FuzzerInjectionPoint(13);
            }

        }
FuzzerInjectionPoint(15);
        return C8;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f4();
FuzzerInjectionPoint(18);
    return f4;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v12 = f0(f0, f0, f0);
FuzzerInjectionPoint(21);
f0(v12, v12, f0);
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(23);
f0();