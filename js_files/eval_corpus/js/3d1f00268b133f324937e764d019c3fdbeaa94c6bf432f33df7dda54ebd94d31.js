
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.c = 4;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
new F0();
FuzzerInjectionPoint(6);
new F0();
FuzzerInjectionPoint(7);
const v5 = new F0();
FuzzerInjectionPoint(8);
class C15 {

    #f = "Nnq6";

    ["boolean"] = 268435441n;

    static 4096 = "PI";

    [-1] = 12n;

    #b;

}
FuzzerInjectionPoint(15);
let v19 = {

    c: -1724909358n,

    __proto__: "boolean",

    6: v5,

    ...v5,

    ..."Nnq6",

};
FuzzerInjectionPoint(22);
Reflect.construct(gc, []);
FuzzerInjectionPoint(23);
const v24 = `
FuzzerInjectionPoint(24);
    function F25(a27, a28, a29, a30) {
FuzzerInjectionPoint(25);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(26);
        a27.localeCompare(F25);
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    new F25(v24);
FuzzerInjectionPoint(29);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(30);
`;
FuzzerInjectionPoint(31);
function f34() {
FuzzerInjectionPoint(32);
    function f35() {
FuzzerInjectionPoint(33);
        v19 >> -1039398310;
FuzzerInjectionPoint(34);
        v19++;
FuzzerInjectionPoint(35);
        return f35;
FuzzerInjectionPoint(36);
    }
FuzzerInjectionPoint(37);
    %OptimizeMaglevOnNextCall(f35);
FuzzerInjectionPoint(38);
    const v39 = %WasmArray();
FuzzerInjectionPoint(39);
    const v40 = {};
FuzzerInjectionPoint(40);
    f35();
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
f34();
FuzzerInjectionPoint(43);
f34();