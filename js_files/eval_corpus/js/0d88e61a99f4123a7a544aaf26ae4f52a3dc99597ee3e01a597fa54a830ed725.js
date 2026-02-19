
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1000000000.0,281579.8326599938];
FuzzerInjectionPoint(2);
v0[1] = v0;
FuzzerInjectionPoint(3);
const v1 = `
FuzzerInjectionPoint(4);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(5);
`;
FuzzerInjectionPoint(6);
const v6 = {

    [v1]: v0,

    get f() {
FuzzerInjectionPoint(9);
        let v5;
FuzzerInjectionPoint(10);
        try { v5 = JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(11);
        return v5;
FuzzerInjectionPoint(12);
    },

};
FuzzerInjectionPoint(14);
const v7 = { ...v6 };