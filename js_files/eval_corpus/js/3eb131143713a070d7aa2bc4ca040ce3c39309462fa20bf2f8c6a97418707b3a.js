
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `

        v4.replace(/O\u{12345}(?<a>.)?/msgi);

    `;

    eval(v4);

    return eval;

}

const v12 = new Worker(f0, { type: "function" });

v12.getMessage(f0);