
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    p(a2, a3) {

        function f4() {

            const v6 = Symbol.dispose;

            const v8 = {

                [v6]() {

                },

            };

            using v9 = v8;

            delete Symbol[106];

            return C0;

        }

        f4();

        f4();

        %OptimizeMaglevOnNextCall(f4);

        f4();

    }

}

const v14 = new C0();

v14.p();