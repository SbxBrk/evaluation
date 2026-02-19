
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    Number.isFinite(Infinity);
FuzzerInjectionPoint(3);
    const v9 = {

        [41803]: Infinity,

        a: "execution",

        c: Infinity,

        e: Infinity,

        f: "execution",

        g: 41803,

        d: 41803,

        b: Infinity,

        o(a7, a8) {
FuzzerInjectionPoint(13);
            return this;
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return f0;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(23);
f0();