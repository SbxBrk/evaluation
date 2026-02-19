
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    const v3 = `

        /\u{12345}\u{23456}/dvi;

    `;

    return a1;

}

new Worker(f0, { type: "function" });