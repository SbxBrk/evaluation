
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    class C4 {

    }

    function f5() {

        const v6 = [536870912,4];

        Symbol.dispose;

        const v9 = {};

        using v10 = v9;

        for (let [i15, i16] = (() => {

                C4.n(v9, 10, v10);

                v6[0];

                return [0, 10];

            })();

            (() => {

                const v17 = i15 !== i15;

                v17 && v17;

                return i15;

            })();

            ) {

        }

        for (const v23 of v6) {

            const v27 = {

                p(a25, a26) {

                },

            };

        }

        return f5;

    }

    return f0;

}

const v30 = { type: "function" };

const v31 = new Worker(f0, v30);

v31.getMessage(v31, v31, f0, v30, "function");

v31.getMessage();