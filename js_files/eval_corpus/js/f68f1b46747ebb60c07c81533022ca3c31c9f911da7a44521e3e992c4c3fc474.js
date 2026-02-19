
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = `

    /\u{12345}\u{23456}/dvi;

`;

const v3 = v1.trimEnd();

function f4(a5, a6, a7) {

    return f4;

}

const v10 = [-55558,Worker,v3];

new Worker(f4, { arguments: v10, type: "function" });