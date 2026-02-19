
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /\p{Script=Greek}/mugi;

const v1 = `

    /\u{12345}\u{23456}/dvi;

`;

v1.replaceAll(v0);