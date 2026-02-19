
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = `

    /(ab)(\xed\xb0\x80)\x01/vi;

`;

function f3(a4, a5, a6) {

    return a6;

}

const v9 = [2,Worker,v1];

new Worker(f3, { arguments: v9, type: "function" });