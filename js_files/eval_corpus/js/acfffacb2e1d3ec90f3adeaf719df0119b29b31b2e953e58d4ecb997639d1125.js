
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2) {

        function f3() {

            const v5 = Symbol.dispose;

            const v13 = {

                toString(a7, a8) {

                    return a8;

                },

                toString(a10, a11) {

                    return a2;

                },

                [v5]() {

                },

            };

            using v14 = v13;

            function F15(a17, a18) {

                if (!new.target) { throw 'must be called with new'; }

            }

            const v19 = { __proto__: v13, h: F15 };

            return v13;

        }

        f3();

        f3();

        %OptimizeMaglevOnNextCall(f3);

        f3();

    }

}

const v23 = new C0(C0);

new C0(v23);