
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `

        /\u{12345}\u{23456}/dvi;

        /a\fb\nc\rd\te\vf/us;

    `;

    const t5 = JSON.stringify;

    const v9 = t5(v4);

    v9.search(v9);

    return f0;

}

const v13 = { type: "function" };

const v14 = new Worker(f0, v13);

v14.getMessage(v14, v14, v13, v14);