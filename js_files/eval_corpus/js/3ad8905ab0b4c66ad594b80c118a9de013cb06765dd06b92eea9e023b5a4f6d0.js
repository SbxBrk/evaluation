
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.0,-1000000000000.0,-2.3420433333039153e+307,0.20621244361029734,0.49401098796864673,-1.9896141489516257,2.2250738585072014e-308,-164502.24793503305,7.277917287432935];
FuzzerInjectionPoint(2);
const v1 = `
FuzzerInjectionPoint(3);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(4);
`;
FuzzerInjectionPoint(5);
const v7 = {

    [v1]: -1024,

    value: v0,

    get f() {
FuzzerInjectionPoint(9);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(10);
    },

};
FuzzerInjectionPoint(12);
const v8 = { ...v7 };