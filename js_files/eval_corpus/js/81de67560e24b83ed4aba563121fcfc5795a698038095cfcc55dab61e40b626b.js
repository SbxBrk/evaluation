
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(Int32Array);
FuzzerInjectionPoint(2);
const v3 = `
FuzzerInjectionPoint(3);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(4);
`;
FuzzerInjectionPoint(5);
JSON.toJSON = v2;
FuzzerInjectionPoint(6);
const v6 = JSON.stringify(JSON, JSON, v3);
FuzzerInjectionPoint(7);
try {
FuzzerInjectionPoint(8);
    JSON.parse(v6, Int8Array);
FuzzerInjectionPoint(9);
} catch(e8) {
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);