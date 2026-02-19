
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v8 = {

    [0.4928425276495927](a2) {
FuzzerInjectionPoint(3);
    },

    set b(a4) {
FuzzerInjectionPoint(5);
        for (let v5 = 0; v5 < 32; v5++) {
FuzzerInjectionPoint(6);
            this["p" + v5] = v5;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
    },

};
FuzzerInjectionPoint(10);
v8.b = v8;
FuzzerInjectionPoint(11);
v8[Symbol.toStringTag] = v8;
FuzzerInjectionPoint(12);
const v11 = { __proto__: v8 };
FuzzerInjectionPoint(13);
v11.p23 = v11;