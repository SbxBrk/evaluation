
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v13 = {

    valueOf() {
FuzzerInjectionPoint(3);
        super[this == this] = 724570.5864328921;
FuzzerInjectionPoint(4);
        function f5(a6, a7) {
FuzzerInjectionPoint(5);
            const v10 = {

                ...a7,

                type: a7,

                get f() {
FuzzerInjectionPoint(9);
                    JSON.stringify(this);
FuzzerInjectionPoint(10);
                    return this;
FuzzerInjectionPoint(11);
                },

            };
FuzzerInjectionPoint(13);
            return v10;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        f5(f5, f5(9, this));
FuzzerInjectionPoint(16);
        return 9;
FuzzerInjectionPoint(17);
    },

};
FuzzerInjectionPoint(19);
const v21 = {

    n(a15, a16, a17) {
FuzzerInjectionPoint(21);
        return Reflect.apply(v13.valueOf, 9, v13);
FuzzerInjectionPoint(22);
    },

};
FuzzerInjectionPoint(24);
try { v21.n(v21, 9, 9); } catch (e) {}