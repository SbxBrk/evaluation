
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(2);
const v3 = new Proxy(v1, {});
FuzzerInjectionPoint(3);
const v4 = `
FuzzerInjectionPoint(4);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(5);
`;
FuzzerInjectionPoint(6);
const v10 = {

    [v4]: -1024,

    h: v3,

    get f() {
FuzzerInjectionPoint(10);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(11);
    },

};
FuzzerInjectionPoint(13);
const v11 = { ...v10 };