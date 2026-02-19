
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

function f1() {

    function f2() {

        for (let [i6, i7] = (() => {

                return arguments;

                return [0, 10];

            })();

            i6;

            ) {

        }

        const v13 = Symbol.dispose;

        const v15 = {

            [v13]() {

            },

        };

        using v16 = v15;

        return v16;

    }

    f2();

    f2();

    %OptimizeMaglevOnNextCall(f2);

    f2();

}

C0.toString = f1;

class C20 {

    static [C0];

}