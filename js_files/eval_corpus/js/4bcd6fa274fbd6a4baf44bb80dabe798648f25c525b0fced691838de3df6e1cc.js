
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        let v2 = 2098;
FuzzerInjectionPoint(4);
        function f3(a4) {
FuzzerInjectionPoint(5);
            const v5 = { maxByteLength: v2 };
FuzzerInjectionPoint(6);
            v5.h = v5;
FuzzerInjectionPoint(7);
            v2 <<= 9007199254740990;
FuzzerInjectionPoint(8);
            return f3;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        f3();
FuzzerInjectionPoint(11);
        f3();
FuzzerInjectionPoint(12);
        return f3;
FuzzerInjectionPoint(13);
        function f9() {
FuzzerInjectionPoint(14);
            const v14 = {

                m(a11, a12, a13) {
FuzzerInjectionPoint(16);
                    return f9;
FuzzerInjectionPoint(17);
                },

            };
FuzzerInjectionPoint(19);
            return f3;
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    return f0;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f0();
FuzzerInjectionPoint(25);
f0();
FuzzerInjectionPoint(26);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(27);
f0();