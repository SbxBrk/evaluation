
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = {};
FuzzerInjectionPoint(5);
const v3 = `
FuzzerInjectionPoint(6);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(7);
`;
FuzzerInjectionPoint(8);
const v9 = {

    [v3]: -1024,

    value: v2,

    get f() {
FuzzerInjectionPoint(12);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(13);
    },

};
FuzzerInjectionPoint(15);
Object.defineProperty(v9.value, "b", { writable: true, value: f0 });
FuzzerInjectionPoint(16);
const v11 = { ...v9 };