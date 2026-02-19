
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    let v1 = `

        const v10 = {

            ["xdY"](a4) {

                !this;

                ++v1;

                Math.trunc(v1);

                try {

                } catch(e9) {

                }

            },

        };

        function f11(a12, a13, a14) {

            class C16 extends Array {

            }

            ({}).constructor;

            class C19 extends C16 {

                #n(a21, a22) {

                    let v23 = -0.0;

                    v23--;

                }

                #n(a26, a27) {

                }

            }

            return C16;

        }

    `;

    eval(v1);

    return eval;

}

const v33 = new Worker(f0, { type: "function" });

v33.getMessage();