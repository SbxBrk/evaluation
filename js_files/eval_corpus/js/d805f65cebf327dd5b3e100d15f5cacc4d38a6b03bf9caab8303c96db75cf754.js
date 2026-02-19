
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    const v1 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(3);
    function f2() {
FuzzerInjectionPoint(4);
        return f2;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    constructor(v1, constructor, constructor).encodeURI(f2).lastIndexOf(f2);
FuzzerInjectionPoint(7);
`;
FuzzerInjectionPoint(8);
eval(v0);
FuzzerInjectionPoint(9);