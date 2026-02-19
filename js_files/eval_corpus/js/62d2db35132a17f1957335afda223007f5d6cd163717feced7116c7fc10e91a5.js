
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    p(a2, a3) {

        function f4() {

            if (this) {

                --C0;

            }

            const v7 = Symbol.dispose;

            const v9 = {

                [v7]() {

                },

            };

            using v10 = v9;

            return v7;

        }

        f4();

        f4();

        %OptimizeMaglevOnNextCall(f4);

        f4();

    }

}

const v14 = new C0();

v14.p(C0, v14, v14, v14, C0);