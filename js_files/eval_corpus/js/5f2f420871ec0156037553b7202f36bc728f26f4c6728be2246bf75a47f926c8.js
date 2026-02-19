
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `

        /\u{12345}\u{23456}[\ca]/u;

    `;

    return eval(v4);

}

const v11 = new Worker(f0, { type: "function" });

v11.getMessage(v11, v11, f0, "function", f0);