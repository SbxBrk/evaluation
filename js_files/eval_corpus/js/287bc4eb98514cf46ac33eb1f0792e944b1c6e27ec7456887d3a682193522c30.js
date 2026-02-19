
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `

        /a\fb\nc\rd\te\vf/us;

    `;

    const t4 = JSON.stringify;

    const v8 = t4(v4);

    v8.search(v8);

    return f0;

}

const v13 = new Worker(f0, { type: "function" });

v13.getMessage();