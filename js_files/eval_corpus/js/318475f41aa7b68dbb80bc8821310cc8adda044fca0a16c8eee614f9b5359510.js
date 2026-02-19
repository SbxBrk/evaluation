
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        const v3 = d8.getExtrasBindingObject();
FuzzerInjectionPoint(4);
        v3.getContinuationPreservedEmbedderData();
FuzzerInjectionPoint(5);
        eval(v3).getContinuationPreservedEmbedderData();
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    %OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(8);
    f1();
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
const v12 = `
FuzzerInjectionPoint(13);
    d(536870912).Float16Array;
FuzzerInjectionPoint(14);
    -2;
FuzzerInjectionPoint(15);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(16);
    for (let [v20,v21,,v22] of Int8Array) {
FuzzerInjectionPoint(17);
        const v24 = Symbol.toStringTag;
FuzzerInjectionPoint(18);
        v21[v24] = v24;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    class C25 {
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    function f26(a27) {
FuzzerInjectionPoint(23);
        return C25;
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
`;
FuzzerInjectionPoint(26);
const v32 = {

    [v12]: -1024,

    get f() {
FuzzerInjectionPoint(29);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(30);
    },

};
FuzzerInjectionPoint(32);
const v33 = { ...v32 };