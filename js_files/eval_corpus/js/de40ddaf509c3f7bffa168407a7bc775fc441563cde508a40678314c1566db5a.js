
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v1 = `

        const v10 = {

            [undefined](a4, a5) {

                function F6() {

                    if (!new.target) { throw 'must be called with new'; }

                }

                eval();

            },

        };

        v10.undefined(f0);

    `;

    eval(v1);

    return eval;

}

const v17 = new Worker(f0, { type: "function" });

v17.getMessage(v17, v17);