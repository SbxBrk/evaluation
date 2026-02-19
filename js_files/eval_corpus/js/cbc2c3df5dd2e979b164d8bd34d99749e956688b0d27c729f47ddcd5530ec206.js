
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v13 = {

    valueOf() {
FuzzerInjectionPoint(3);
        const v4 = JSON.stringify({});
FuzzerInjectionPoint(4);
        function f5(a6, a7) {
FuzzerInjectionPoint(5);
            const v10 = {

                ...a7,

                type: v4,

                get f() {
FuzzerInjectionPoint(9);
                    JSON.stringify(this);
FuzzerInjectionPoint(10);
                    return this;
FuzzerInjectionPoint(11);
                },

                [v4]: a7,

            };
FuzzerInjectionPoint(14);
            return v10;
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        f5(f5, f5(f5, 9));
FuzzerInjectionPoint(17);
        return JSON;
FuzzerInjectionPoint(18);
    },

};
FuzzerInjectionPoint(20);
const v21 = {

    n(a15, a16, a17) {
FuzzerInjectionPoint(22);
        Reflect.apply(v13.valueOf, 9, v13);
FuzzerInjectionPoint(23);
        return v13;
FuzzerInjectionPoint(24);
    },

};
FuzzerInjectionPoint(26);
try { v21.n(v21, v21, v13, v13); } catch (e) {}