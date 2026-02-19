
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `

    `;

    /(?<a>.)\k<a>/dvg.exec(v4);

    return a2;

}

const v9 = { type: "function" };

const v10 = new Worker(f0, v9);

v10.getMessage(v9);