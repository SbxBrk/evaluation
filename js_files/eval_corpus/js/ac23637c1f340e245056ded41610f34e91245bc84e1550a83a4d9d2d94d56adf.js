
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v4 = {

        b: "xHy54",

        f: "symbol",

        d: "dL",

        ..."dL",

        c: "dL",

        ["symbol"]: "dL",

        __proto__: "dL",

    };
FuzzerInjectionPoint(11);
    v4[1];
FuzzerInjectionPoint(12);
    return v4;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v6 = f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
const v8 = f0();
FuzzerInjectionPoint(17);
v8.d = v8;
FuzzerInjectionPoint(18);
[f0];
FuzzerInjectionPoint(19);
17176 + 17176;
FuzzerInjectionPoint(20);
2147483648 % 2147483648;
FuzzerInjectionPoint(21);
2.0 - 2.0;
FuzzerInjectionPoint(22);
class C19 {

}
FuzzerInjectionPoint(24);
new C19();
FuzzerInjectionPoint(25);
const v23 = new Set();
FuzzerInjectionPoint(26);
v23.clear();
FuzzerInjectionPoint(27);
function f25() {
FuzzerInjectionPoint(28);
    try {
FuzzerInjectionPoint(29);
        Set.delete();
FuzzerInjectionPoint(30);
    } catch(e27) {
FuzzerInjectionPoint(31);
        e27.e = e27;
FuzzerInjectionPoint(32);
        e27.message;
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
    let [v29] = v23;
FuzzerInjectionPoint(35);
    v29 ?? v29;
FuzzerInjectionPoint(36);
    const v37 = {

        p(a32, a33) {
FuzzerInjectionPoint(38);
            const v34 = this?.propertyIsEnumerable;
FuzzerInjectionPoint(39);
            try { v34(v29); } catch (e) {}
FuzzerInjectionPoint(40);
            this.hasOwnProperty(a32);
FuzzerInjectionPoint(41);
        },

    };
FuzzerInjectionPoint(43);
    const v38 = v37?.__lookupGetter__;
FuzzerInjectionPoint(44);
    try { v38(v6); } catch (e) {}
FuzzerInjectionPoint(45);
    const v40 = v37?.p;
FuzzerInjectionPoint(46);
    try { v40(1000000.0); } catch (e) {}
FuzzerInjectionPoint(47);
    let v42;
FuzzerInjectionPoint(48);
    try { v42 = v37.p(f25, 1073741824); } catch (e) {}
FuzzerInjectionPoint(49);
    Array();
FuzzerInjectionPoint(50);
    function f46(a47) {
FuzzerInjectionPoint(51);
        Math.imul(v37);
FuzzerInjectionPoint(52);
        return v29;
FuzzerInjectionPoint(53);
    }
FuzzerInjectionPoint(54);
    ([v42,1000000.0,"p",C19,v42])?.fill;
FuzzerInjectionPoint(55);
    const v52 = v37["p"]("p");
FuzzerInjectionPoint(56);
    try { v52.valueOf(); } catch (e) {}
FuzzerInjectionPoint(57);
    function f54() {
FuzzerInjectionPoint(58);
        return f54;
FuzzerInjectionPoint(59);
    }
FuzzerInjectionPoint(60);
    let v55;
FuzzerInjectionPoint(61);
    try { v55 = f54(); } catch (e) {}
FuzzerInjectionPoint(62);
    v55();
FuzzerInjectionPoint(63);
    const v57 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(69);
    const v59 = Int16Array.constructor;
FuzzerInjectionPoint(70);
    try { v59.constructor(); } catch (e) {}
FuzzerInjectionPoint(71);
    return f25;
FuzzerInjectionPoint(72);
}
FuzzerInjectionPoint(73);
const v61 = f25();
FuzzerInjectionPoint(74);
f25();
FuzzerInjectionPoint(75);
const v63 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(76);
function f64(a65, a66) {
FuzzerInjectionPoint(77);
    %OptimizeFunctionOnNextCall(v61);
FuzzerInjectionPoint(78);
    v61();
FuzzerInjectionPoint(79);
}
FuzzerInjectionPoint(80);
v63.toString = f64;
FuzzerInjectionPoint(81);
class C68 extends Set {

    [v63] = v63;

}