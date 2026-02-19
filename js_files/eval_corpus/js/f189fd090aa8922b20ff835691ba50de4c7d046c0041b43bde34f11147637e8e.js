
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(3);
        const v4 = /abc?/musg;
FuzzerInjectionPoint(4);
        const v5 = /W/dsgi;
FuzzerInjectionPoint(5);
        /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(6);
        function f7(a8, a9) {
FuzzerInjectionPoint(7);
            const v10 = a8.flags;
FuzzerInjectionPoint(8);
            const v11 = v10 == v10;
FuzzerInjectionPoint(9);
            const v14 = {

                ...v5,

                p(a13) {
FuzzerInjectionPoint(12);
                    return f0;
FuzzerInjectionPoint(13);
                },

            };
FuzzerInjectionPoint(15);
            function F15(a17, a18, a19) {
FuzzerInjectionPoint(16);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(17);
            }
FuzzerInjectionPoint(18);
            new F15(v4);
FuzzerInjectionPoint(19);
            return v11;
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
        f7(v5);
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    return a2;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
const v22 = f0();
FuzzerInjectionPoint(26);
const v23 = f0(v22, f0, v22);
FuzzerInjectionPoint(27);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(28);
f0(v23, v22, v22);