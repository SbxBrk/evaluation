
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int16Array(Int16Array, Int16Array, Int16Array);
FuzzerInjectionPoint(2);
const v4 = Array(77);
FuzzerInjectionPoint(3);
const v5 = `
FuzzerInjectionPoint(4);
    v1[/\u{12345}\u{23456}/dvi];
FuzzerInjectionPoint(5);
`;
FuzzerInjectionPoint(6);
const v11 = {

    [v5]: v4,

    get f() {
FuzzerInjectionPoint(9);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(10);
        return Int16Array;
FuzzerInjectionPoint(11);
    },

};
FuzzerInjectionPoint(13);
const v12 = { ...v11 };