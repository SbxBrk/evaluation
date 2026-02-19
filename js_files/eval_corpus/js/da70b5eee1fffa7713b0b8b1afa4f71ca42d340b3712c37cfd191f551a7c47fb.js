
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float32Array(2);
FuzzerInjectionPoint(2);
function f4(a5, a6) {
FuzzerInjectionPoint(3);
    return 18388;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v3[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(6);
v3[1] = v3;
FuzzerInjectionPoint(7);
const v9 = `
FuzzerInjectionPoint(8);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(9);
`;
FuzzerInjectionPoint(10);
JSON.stringify(v3, 2, v9);
FuzzerInjectionPoint(11);