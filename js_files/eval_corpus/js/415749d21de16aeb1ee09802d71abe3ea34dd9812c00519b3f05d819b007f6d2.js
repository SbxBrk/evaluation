
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v15 = {

    toString(a3, a4) {
FuzzerInjectionPoint(3);
        function f6(a7, a8, a9) {
FuzzerInjectionPoint(4);
            Math.tan("function");
FuzzerInjectionPoint(5);
            return 10000n;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        f6();
FuzzerInjectionPoint(8);
        const v13 = f6();
FuzzerInjectionPoint(9);
        %OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(10);
        f6();
FuzzerInjectionPoint(11);
        return v13;
FuzzerInjectionPoint(12);
    },

};
FuzzerInjectionPoint(14);
function f16(a17, a18) {
FuzzerInjectionPoint(15);
    const v22 = {

        ...a18,

        [a18](a20, a21) {
FuzzerInjectionPoint(18);
        },

    };
FuzzerInjectionPoint(20);
    return v22;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f16(10000n, f16(1771191345n, v15));