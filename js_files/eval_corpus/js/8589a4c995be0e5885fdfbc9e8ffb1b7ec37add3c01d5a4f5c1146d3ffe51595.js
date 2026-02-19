
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = {

    set b(a1) {
FuzzerInjectionPoint(3);
        for (let v2 = 0; v2 < 25; v2++) {
FuzzerInjectionPoint(4);
            const v4 = "p" + v2;
FuzzerInjectionPoint(5);
            this[v4] = v4;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
    },

};
FuzzerInjectionPoint(9);
v5.b = v5;
FuzzerInjectionPoint(10);
({ __proto__: v5 }).p24;