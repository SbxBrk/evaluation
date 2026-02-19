
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    constructor(a5) {
FuzzerInjectionPoint(3);
        this.toString = a5;
FuzzerInjectionPoint(4);
        let v8;
FuzzerInjectionPoint(5);
        try { v8 = a5(-4294967295, -4, -1315186092, -4, a5); } catch (e) {}
FuzzerInjectionPoint(6);
        try { v8(); } catch (e) {}
FuzzerInjectionPoint(7);
    }

    static #f;

    static #c = "sg2X";

    static #e = -4294967295;

    [-4294967295] = -9007199254740992;

}
FuzzerInjectionPoint(13);
const v10 = new C3(C3);
FuzzerInjectionPoint(14);
new C3("sg2X");
FuzzerInjectionPoint(15);
new C3(v10);
FuzzerInjectionPoint(16);
let v15 = new BigInt64Array(111);
FuzzerInjectionPoint(17);
new BigUint64Array(7);
FuzzerInjectionPoint(18);
new Int32Array();
FuzzerInjectionPoint(19);
const v22 = /q(?:ab){4,7}/dvgy;
FuzzerInjectionPoint(20);
let v23 = /i(x)(x)(x)(x)(x)(x)(x)(x)(x)(x)\11/dsgi;
FuzzerInjectionPoint(21);
const v24 = /O/mdvg;
FuzzerInjectionPoint(22);
function F25(a27, a28) {
FuzzerInjectionPoint(23);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(24);
    const v29 = this.constructor;
FuzzerInjectionPoint(25);
    try { new v29(this, this); } catch (e) {}
FuzzerInjectionPoint(26);
    try { a28.toString(); } catch (e) {}
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
const v32 = new C3(v23, v24);
FuzzerInjectionPoint(29);
for (const v33 in v15) {
FuzzerInjectionPoint(30);
    try { F25(7, C3); } catch (e) {}
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
const v36 = new F25(v23 = v22, v24);
FuzzerInjectionPoint(33);
function f37(a38, a39, a40, a41) {
FuzzerInjectionPoint(34);
    const v51 = {

        m(a43, a44, a45, a46) {
FuzzerInjectionPoint(36);
            [a41,v15] = v15;
FuzzerInjectionPoint(37);
            const v47 = v24.dotAll;
FuzzerInjectionPoint(38);
            F25.m();
FuzzerInjectionPoint(39);
            a46.a = v47;
FuzzerInjectionPoint(40);
            v23 ^ a43;
FuzzerInjectionPoint(41);
            try { F25(a41, v23); } catch (e) {}
FuzzerInjectionPoint(42);
        },

        g: a41,

        [a41]: v24,

        264253359: a39,

        h: F25,

        ...a38,

    };
FuzzerInjectionPoint(49);
}
FuzzerInjectionPoint(50);
f37(v10, v36, F25, v23);
FuzzerInjectionPoint(51);
v10[264253359];
FuzzerInjectionPoint(52);
f37(v32, f37(v32, F25, v32, v23));
FuzzerInjectionPoint(53);
function f57(a58, a59, a60) {
FuzzerInjectionPoint(54);
    return f57;
FuzzerInjectionPoint(55);
}
FuzzerInjectionPoint(56);
([-4.783644909727003,f57])[1];