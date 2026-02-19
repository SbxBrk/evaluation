
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1;
FuzzerInjectionPoint(2);
try { v1 = Int32Array.trim(Int32Array, Int32Array); } catch (e) {}
FuzzerInjectionPoint(3);
const v2 = [v1];
FuzzerInjectionPoint(4);
const v3 = `
FuzzerInjectionPoint(5);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(6);
`;
FuzzerInjectionPoint(7);
const v8 = {

    [v3]: v2,

    get f() {
FuzzerInjectionPoint(10);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(11);
        return Int32Array;
FuzzerInjectionPoint(12);
    },

};
FuzzerInjectionPoint(14);
const v9 = { ...v8 };