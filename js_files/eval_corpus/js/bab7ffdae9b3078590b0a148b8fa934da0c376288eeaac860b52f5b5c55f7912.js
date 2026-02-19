
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];

function f1(a2, a3) {

}

function f5(a6, a7) {

    const v8 = `

        function f9(a10, a11, a12) {

            function f13(a14, a15, a16) {

                function f17(a18, a19, a20) {

                }

            }

        }

        const v21 = { ...v0 };

    `;

    eval(v8);

}

new Worker(f5, { type: "function" });

new Worker(f1, { type: "function" });