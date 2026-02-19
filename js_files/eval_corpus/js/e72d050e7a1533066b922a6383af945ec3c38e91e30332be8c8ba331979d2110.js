
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = `
FuzzerInjectionPoint(2);
    constructor(536870912).Float16Array;
FuzzerInjectionPoint(3);
    -2;
FuzzerInjectionPoint(4);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(5);
    for (let [v10,v11,,v12] of Int8Array) {
FuzzerInjectionPoint(6);
        const v14 = Symbol.toStringTag;
FuzzerInjectionPoint(7);
        v11[v14] = v14;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    class C15 {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    function f16(a17) {
FuzzerInjectionPoint(12);
        return C15;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
`;
FuzzerInjectionPoint(15);
const v21 = {

    [v2]: -1000000.0,

    get f() {
FuzzerInjectionPoint(18);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(19);
        return this;
FuzzerInjectionPoint(20);
    },

};
FuzzerInjectionPoint(22);
const v22 = { ...v21 };