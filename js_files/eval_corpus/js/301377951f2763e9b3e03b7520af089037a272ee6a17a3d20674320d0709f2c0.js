
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int32Array(Int32Array);
FuzzerInjectionPoint(2);
const v2 = `
FuzzerInjectionPoint(3);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(4);
`;
FuzzerInjectionPoint(5);
JSON.toJSON = v1;
FuzzerInjectionPoint(6);
const v5 = JSON.stringify(JSON, JSON, v2);
FuzzerInjectionPoint(7);
try {
FuzzerInjectionPoint(8);
    JSON.parse(v5);
FuzzerInjectionPoint(9);
} catch(e7) {
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);