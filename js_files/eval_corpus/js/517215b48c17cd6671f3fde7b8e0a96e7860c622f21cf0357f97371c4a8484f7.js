
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v1 = `

        const v7 = {

            ["xdY"](a4) {

                try {

                    super.asIntN();

                } catch(e6) {

                }

            },

        };

        function f8(a9, a10, a11) {

            class C13 extends Array {

            }

            class C14 extends C13 {

                #n(a16, a17) {

                    let v18 = -0.0;

                    v18--;

                }

                #n(a21, a22) {

                }

            }

            return f0;

        }

    `;

    eval(v1);

    return f0;

}

const v28 = new Worker(f0, { type: "function" });

v28.getMessage();