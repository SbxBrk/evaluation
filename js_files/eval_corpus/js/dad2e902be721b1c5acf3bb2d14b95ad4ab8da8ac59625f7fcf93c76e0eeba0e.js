
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v22 = {

        o(a5, a6) {
FuzzerInjectionPoint(4);
            return this.undefined();
FuzzerInjectionPoint(5);
        },

        [a1](a9, a10) {
FuzzerInjectionPoint(7);
            const v11 = [268435456,1575558225,37116,-246750009,-2147483647,536870912,47033,1024,-333751300,-4294967297];
FuzzerInjectionPoint(8);
            const v13 = 65536n ^ 65536n;
FuzzerInjectionPoint(9);
            function F14(a16, a17) {
FuzzerInjectionPoint(10);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
                a17 ^ a17;
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            const v19 = new F14(v11, v13);
FuzzerInjectionPoint(14);
            const v20 = v19.constructor;
FuzzerInjectionPoint(15);
            new v20(v20, v20, a10, v11);
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    v22.o(f0, f0, v22, a3, f0);
FuzzerInjectionPoint(19);
    return f0;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f0.apply();
FuzzerInjectionPoint(22);
f0();
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(24);
f0();