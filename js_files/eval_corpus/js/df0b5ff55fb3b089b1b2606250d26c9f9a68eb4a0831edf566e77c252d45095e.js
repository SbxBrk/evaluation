
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v1 = `

        /\u{12345}\u{23456}/dvi;

    `;

    return v1[12];

}

const v4 = f0();

function f5(a6, a7, a8) {

    return f5;

}

const v11 = [v4];

new Worker(f5, { arguments: v11, type: "function" });