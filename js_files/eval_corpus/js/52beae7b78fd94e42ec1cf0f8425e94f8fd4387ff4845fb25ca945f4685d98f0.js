
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    return a2;

}

function f4(a5, a6) {

    const v7 = `

        function f8(a9, a10, a11) {

            return f8;

        }

        new Worker(f8, { type: "function" });

    `;

    eval(v7);

}

new Worker(f4, { type: "function" });

new Worker(f0, { type: "function" });