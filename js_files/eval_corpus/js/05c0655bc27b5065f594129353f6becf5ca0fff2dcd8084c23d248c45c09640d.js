
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `

        /\ud808\udf45*DWCr/dvi;

    `;

    eval(v4);

    return a3;

}

const v11 = new Worker(f0, { type: "function" });

v11.getMessage(v11);