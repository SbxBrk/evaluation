
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `

        /wP\u{12345}\u{23456}/vsgi;

    `;

    /W\P{scx=Greek}/udsi.exec(v4);

    return f0;

}

const v11 = new Worker(f0, { type: "function" });

v11.getMessage(v11);