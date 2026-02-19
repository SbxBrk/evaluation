
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v9 = {

        m(a5) {
FuzzerInjectionPoint(4);
            return a5;
FuzzerInjectionPoint(5);
        },

        1073741824: "function",

        ["string"]: "function",

        [7]: "function",

        ["function"]: "function",

        h: "function",

        __proto__: "string",

        [f0]: "function",

        c: 7,

        1073741825: "function",

        d: "string",

    };
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v10 = f0();
FuzzerInjectionPoint(19);
const v11 = f0();
FuzzerInjectionPoint(20);
const v12 = f0();
FuzzerInjectionPoint(21);
class C14 {

    constructor(a16) {
FuzzerInjectionPoint(23);
        gc({ execution: "async" });
FuzzerInjectionPoint(24);
    }

    [v12] = v10;

    g;

    1073741824 = v10;

    static #c = v10;

}
FuzzerInjectionPoint(30);
new C14(v11);
FuzzerInjectionPoint(31);
const v22 = new C14(v10);
FuzzerInjectionPoint(32);
new C14(v11);
FuzzerInjectionPoint(33);
new Map();
FuzzerInjectionPoint(34);
function F26(a28, a29, a30, a31) {
FuzzerInjectionPoint(35);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(36);
    this.e = v22;
FuzzerInjectionPoint(37);
    this.b = Map;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
new F26(C14, false, C14, f0);
FuzzerInjectionPoint(40);
const v34 = %WasmArray();
FuzzerInjectionPoint(41);
const v36 = Reflect.getPrototypeOf(v34);
FuzzerInjectionPoint(42);
const t41 = [2.2250738585072014e-308,0.39263242420380107,700.9901703170863,-8.010208843780207e+307,1e-15];
FuzzerInjectionPoint(43);
t41.__proto__ = v36;
FuzzerInjectionPoint(44);
try { ("MEpeA").lastIndexOf(Reflect, v34); } catch (e) {}
FuzzerInjectionPoint(45);
const v43 = %WasmStruct();
FuzzerInjectionPoint(46);
class C44 {

}
FuzzerInjectionPoint(48);
function f45(a46) {
FuzzerInjectionPoint(49);
    const v47 = a46 == a46;
FuzzerInjectionPoint(50);
    -9 - v47;
FuzzerInjectionPoint(51);
    const v51 = v47 ** v47;
FuzzerInjectionPoint(52);
    -(-9) & v51;
FuzzerInjectionPoint(53);
    function F55(a57, a58, a59, a60) {
FuzzerInjectionPoint(54);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(55);
        try { new a57(a59, Int8Array); } catch (e) {}
FuzzerInjectionPoint(56);
        try { a58.apply(a58, 3); } catch (e) {}
FuzzerInjectionPoint(57);
    }
FuzzerInjectionPoint(58);
    new F55(F55, F55);
FuzzerInjectionPoint(59);
    const v64 = new F55(Int8Array, f45);
FuzzerInjectionPoint(60);
    v64.constructor;
FuzzerInjectionPoint(61);
}