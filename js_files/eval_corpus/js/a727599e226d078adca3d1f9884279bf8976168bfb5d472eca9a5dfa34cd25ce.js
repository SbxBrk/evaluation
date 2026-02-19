
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1073741824];
FuzzerInjectionPoint(2);
let v1;
FuzzerInjectionPoint(3);
try { v1 = v0(); } catch (e) {}
FuzzerInjectionPoint(4);
const v2 = `
FuzzerInjectionPoint(5);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(6);
`;
FuzzerInjectionPoint(7);
const v8 = {

    [v2]: -1024,

    value: v1,

    get f() {
FuzzerInjectionPoint(11);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(12);
    },

};
FuzzerInjectionPoint(14);
const v9 = { ...v8 };