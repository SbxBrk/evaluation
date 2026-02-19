
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v11 = {

    valueOf() {
FuzzerInjectionPoint(3);
        function f3(a4, a5) {
FuzzerInjectionPoint(4);
            const v8 = {

                ...a5,

                type: a5,

                get f() {
FuzzerInjectionPoint(8);
                    JSON.stringify(this);
FuzzerInjectionPoint(9);
                    return this;
FuzzerInjectionPoint(10);
                },

            };
FuzzerInjectionPoint(12);
            return v8;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        f3(f3, f3(9, this));
FuzzerInjectionPoint(15);
        return 9;
FuzzerInjectionPoint(16);
    },

};
FuzzerInjectionPoint(18);
const v19 = {

    n(a13, a14, a15) {
FuzzerInjectionPoint(20);
        Reflect.apply(v11.valueOf, 9, v11);
FuzzerInjectionPoint(21);
        return a15;
FuzzerInjectionPoint(22);
    },

};
FuzzerInjectionPoint(24);
try { v19.n(v11, v19, v11, v19); } catch (e) {}