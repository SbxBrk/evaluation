
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v20 = {

        o(a5, a6) {
FuzzerInjectionPoint(4);
            return this.undefined(f0, a6);
FuzzerInjectionPoint(5);
        },

        [a1](a9, a10) {
FuzzerInjectionPoint(7);
            let v11 = undefined;
FuzzerInjectionPoint(8);
            const v13 = 65536n ^ 65536n;
FuzzerInjectionPoint(9);
            const v15 = {

                get h() {
FuzzerInjectionPoint(11);
                    v11 = v13;
FuzzerInjectionPoint(12);
                    return a2;
FuzzerInjectionPoint(13);
                },

            };
FuzzerInjectionPoint(15);
            try {
FuzzerInjectionPoint(16);
                SharedArrayBuffer();
FuzzerInjectionPoint(17);
            } catch(e18) {
FuzzerInjectionPoint(18);
                e18.stack;
FuzzerInjectionPoint(19);
            }
FuzzerInjectionPoint(20);
        },

    };
FuzzerInjectionPoint(22);
    v20.o();
FuzzerInjectionPoint(23);
    return f0;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f0();
FuzzerInjectionPoint(26);
f0();
FuzzerInjectionPoint(27);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(28);
f0();