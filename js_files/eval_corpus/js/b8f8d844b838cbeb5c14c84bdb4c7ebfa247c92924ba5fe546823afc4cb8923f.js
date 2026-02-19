
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v1 = `

        const v8 = {

            [2](a4, a5, a6) {

                /\u{12345}(\xed\xb0\x80)\x01/miy;

            },

        };

    `;

    return eval(v1);

}

const v14 = new Worker(f0, { type: "function" });

v14.getMessage();