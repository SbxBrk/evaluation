
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `

        let v5 = 10;

        for (;

            v5--;

            (() => {

                class C7 {

                }

            })()) {

            const v9 = {

                n() {

                    return this;

                },

            };

        }

    `;

    eval(v4);

    return f0;

}

const v15 = new Worker(f0, { type: "function" });

v15.getMessage(v15);