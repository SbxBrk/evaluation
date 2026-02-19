
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-2.2250738585072014e-308,-2.2250738585072014e-308,1.0];
FuzzerInjectionPoint(2);
v2.unshift(v2);
FuzzerInjectionPoint(3);
const v4 = [v2,v2,-2.2250738585072014e-308,v2,-2.2250738585072014e-308];
FuzzerInjectionPoint(4);
try { v2.findLast(); } catch (e) {}
FuzzerInjectionPoint(5);
const v7 = { f: v4 };
FuzzerInjectionPoint(6);
const v8 = `
FuzzerInjectionPoint(7);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(8);
`;
FuzzerInjectionPoint(9);
const v13 = {

    [v8]: 1,

    value: v7,

    get f() {
FuzzerInjectionPoint(13);
        let v12;
FuzzerInjectionPoint(14);
        try { v12 = JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(15);
        return v12;
FuzzerInjectionPoint(16);
    },

};
FuzzerInjectionPoint(18);
const v14 = { ...v13 };