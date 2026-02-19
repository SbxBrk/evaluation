
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v28 = {

        o(a5, a6) {
FuzzerInjectionPoint(4);
            this.undefined();
FuzzerInjectionPoint(5);
            return [-47675,-64045,1376283592,4,2147483649,-65537,512,-16873,268435440,-2];
FuzzerInjectionPoint(6);
        },

        [a1](a10, a11) {
FuzzerInjectionPoint(8);
            function f12() {
FuzzerInjectionPoint(9);
                const v13 = [268435456,1575558225,37116,-246750009,-2147483647,536870912,47033,1024,-333751300,-4294967297];
FuzzerInjectionPoint(10);
                const v15 = 65536n ^ 65536n;
FuzzerInjectionPoint(11);
                const v20 = {

                    [v13](a17, a18, a19) {
FuzzerInjectionPoint(13);
                    },

                };
FuzzerInjectionPoint(15);
                function F21(a23, a24) {
FuzzerInjectionPoint(16);
                    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(17);
                }
FuzzerInjectionPoint(18);
                new F21(v13, v15);
FuzzerInjectionPoint(19);
                return F21;
FuzzerInjectionPoint(20);
            }
FuzzerInjectionPoint(21);
            f12();
FuzzerInjectionPoint(22);
            f12();
FuzzerInjectionPoint(23);
        },

    };
FuzzerInjectionPoint(25);
    v28.o();
FuzzerInjectionPoint(26);
    v28.o(f0, a1, v28);
FuzzerInjectionPoint(27);
    v28.undefined(a1, a3);
FuzzerInjectionPoint(28);
    return a3;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f0();
FuzzerInjectionPoint(31);
f0();
FuzzerInjectionPoint(32);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(33);
f0();