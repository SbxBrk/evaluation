
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [[-12,-12,-12,-12]];
FuzzerInjectionPoint(2);
v2[1] = v2;
FuzzerInjectionPoint(3);
const v3 = `
FuzzerInjectionPoint(4);
    -12 << -12;
FuzzerInjectionPoint(5);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(6);
`;
FuzzerInjectionPoint(7);
const v9 = {

    [v3]: v2,

    get f() {
FuzzerInjectionPoint(10);
        let v8;
FuzzerInjectionPoint(11);
        try { v8 = JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(12);
        return v8;
FuzzerInjectionPoint(13);
    },

};
FuzzerInjectionPoint(15);
const v10 = { ...v9 };