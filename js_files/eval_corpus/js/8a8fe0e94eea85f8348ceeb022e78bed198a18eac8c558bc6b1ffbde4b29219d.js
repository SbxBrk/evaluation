
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(3);
`;
FuzzerInjectionPoint(4);
const v2 = `
FuzzerInjectionPoint(5);
    /a\wa\fb\nc\rd\te\vfkj[\0]/msy;
FuzzerInjectionPoint(6);
`;
FuzzerInjectionPoint(7);
const v4 = { type: v2 };
FuzzerInjectionPoint(8);
v4.toJSON = v0;
FuzzerInjectionPoint(9);
JSON.parse(JSON.stringify(v4));
FuzzerInjectionPoint(10);