
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-33956,960854531,268435440];
FuzzerInjectionPoint(2);
const v4 = Array(109);
FuzzerInjectionPoint(3);
const v9 = new SharedArrayBuffer(1583, { maxByteLength: 1073741824 });
FuzzerInjectionPoint(4);
const v10 = `
FuzzerInjectionPoint(5);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(6);
`;
FuzzerInjectionPoint(7);
const v15 = {

    [v10]: v0,

    get f() {
FuzzerInjectionPoint(10);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(11);
    },

};
FuzzerInjectionPoint(13);
const v16 = { ...v15 };
FuzzerInjectionPoint(14);
const v17 = new Float64Array(v9);
FuzzerInjectionPoint(15);
v17.set(v4);