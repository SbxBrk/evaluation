
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [122.15810741881455,0.0,1000000000000.0,1000.0,1000000.0,0.5446718910783158,-1000000.0,1000000000.0,Infinity];
FuzzerInjectionPoint(2);
const v1 = `
FuzzerInjectionPoint(3);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(4);
`;
FuzzerInjectionPoint(5);
const v6 = {

    [v1]: v0,

    get f() {
FuzzerInjectionPoint(8);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(9);
        return v1;
FuzzerInjectionPoint(10);
    },

};
FuzzerInjectionPoint(12);
const v7 = { ...v6 };