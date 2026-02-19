
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [536870887,9223372036854775807,-1,-62483,-9007199254740991,-33305];
FuzzerInjectionPoint(2);
v0.pop();
FuzzerInjectionPoint(3);
const v4 = new Float32Array(v0);
FuzzerInjectionPoint(4);
v4.toJSON = v0;
FuzzerInjectionPoint(5);
const v5 = `
FuzzerInjectionPoint(6);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(7);
`;
FuzzerInjectionPoint(8);
JSON.stringify(v4, 2, v5).split(v5);
FuzzerInjectionPoint(9);