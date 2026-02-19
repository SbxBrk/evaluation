
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    const v5 = `

        Uint8Array | 1000000.0;

        /\u{12345}\u{23456}/dvi;

    `;

    const t5 = JSON.stringify;

    const v11 = t5(v5);

    v11.search(v11);

    return f1;

}

const v16 = new Worker(f1, { type: "function" });

v16.getMessage(v16, v16);