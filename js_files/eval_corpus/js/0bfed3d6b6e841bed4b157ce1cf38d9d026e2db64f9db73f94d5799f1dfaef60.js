
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `

        function f5(a6, a7) {

            /Qh[xyz]\p{Nd}/musgy;

            return f5;

        }

    `;

    eval(v4);

    return f0;

}

const v14 = new Worker(f0, { type: "function" });

v14.getMessage();