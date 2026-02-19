
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `

        /\u{12345}\u{23456}/dvi;

    `;

    const t4 = JSON.stringify;

    const v8 = t4(v4);

    return v8.search(v8);

}

const v12 = { type: "function" };

const v13 = new Worker(f0, v12);

v13.getMessage(v12, v13, v13, v13);