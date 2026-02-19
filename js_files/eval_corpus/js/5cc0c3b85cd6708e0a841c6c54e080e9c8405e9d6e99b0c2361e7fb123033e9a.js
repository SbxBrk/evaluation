
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    const v5 = `

        /\u{12345}\u{23456}/dvi;

    `;

    new Uint8Array(268435439);

    return v5.search();

}

const v13 = new Worker(f1, { type: "function" });

v13.getMessage(v13, f1, v13);