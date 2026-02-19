
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2.220446049250313e-16,-2.0,907.3332779979594,-5.195748317076583,1.7976931348623157e+308];

class C1 {

    p(a3, a4) {

        function f5() {

            const v7 = Symbol.dispose;

            const v9 = {

                f: a3,

                ...v0,

                7: v7,

                [v7]() {

                },

            };

            using v10 = v9;

            return f5;

        }

        f5();

        f5();

        %OptimizeMaglevOnNextCall(f5);

        f5();

    }

}

const v14 = new C1();

v14.p(v14, v0, v14, v0);