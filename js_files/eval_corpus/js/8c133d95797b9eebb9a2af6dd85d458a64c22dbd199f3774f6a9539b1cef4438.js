
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v1 = [-4,-9223372036854775807,65535,-46060,512];

    const v2 = `

        const v7 = {

            [undefined](a5, a6) {

            },

        };

        v7.undefined(f0, f0, v7);

        function f9(a10, a11, a12) {

            class C14 extends Array {

                static #o(a16, a17) {

                    super.f = v1;

                }

            }

            return v1;

        }

        f9(f0, f0, undefined);

    `;

    return eval(v2);

}

const v24 = new Worker(f0, { type: "function" });

v24.getMessage("function", v24, v24, Worker, Worker);