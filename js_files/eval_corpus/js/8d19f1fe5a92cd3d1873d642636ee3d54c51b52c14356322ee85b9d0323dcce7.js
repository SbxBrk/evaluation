
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `

        ("valueOf").replace(/O\u{12345}(?<a>.)?/msgi);

    `;

    eval(v4);

    return f0;

}

const v12 = { type: "function" };

const v13 = new Worker(f0, v12);

v13.getMessage(v12, v13, Worker, v13);