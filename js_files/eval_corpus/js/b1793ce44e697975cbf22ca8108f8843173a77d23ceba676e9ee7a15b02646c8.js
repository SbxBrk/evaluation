
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = `
FuzzerInjectionPoint(2);
    constructor(536870912).Float16Array;
FuzzerInjectionPoint(3);
    -2;
FuzzerInjectionPoint(4);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(5);
    for (let [v9,v10,,v11] of Int8Array) {
FuzzerInjectionPoint(6);
        const v13 = Symbol.toStringTag;
FuzzerInjectionPoint(7);
        v10[v13] = v13;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    class C14 {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    function f15(a16) {
FuzzerInjectionPoint(12);
        return C14;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
`;
FuzzerInjectionPoint(15);
const v21 = {

    [v1]: -1024,

    get f() {
FuzzerInjectionPoint(18);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(19);
    },

};
FuzzerInjectionPoint(21);
const v22 = { ...v21 };