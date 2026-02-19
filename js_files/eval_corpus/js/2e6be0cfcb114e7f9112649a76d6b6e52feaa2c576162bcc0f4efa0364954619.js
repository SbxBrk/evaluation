
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v19 = {

        ...a4,

        ...a4,

        get e() {
FuzzerInjectionPoint(6);
            const v7 = [-9223372036854775808,-4];
FuzzerInjectionPoint(7);
            function f8(a9) {
FuzzerInjectionPoint(8);
                const v11 = Math.acos(Math);
FuzzerInjectionPoint(9);
                let v12 = Math.tanh(v7);
FuzzerInjectionPoint(10);
                new BigUint64Array();
FuzzerInjectionPoint(11);
                v12--;
FuzzerInjectionPoint(12);
                return v11;
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            f8(a3);
FuzzerInjectionPoint(15);
            f8(a2);
FuzzerInjectionPoint(16);
            %OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(17);
            f8(a5);
FuzzerInjectionPoint(18);
            return f8;
FuzzerInjectionPoint(19);
        },

    };
FuzzerInjectionPoint(21);
    return v19;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f1(-65536, -65536, f1(-65536, f1, f1, f1));