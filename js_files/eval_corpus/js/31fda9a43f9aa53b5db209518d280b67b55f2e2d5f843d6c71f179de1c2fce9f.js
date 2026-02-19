
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
!Array;
FuzzerInjectionPoint(2);
let v3 = Symbol.dispose;
FuzzerInjectionPoint(3);
function F5() {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = new F5();
FuzzerInjectionPoint(7);
const v9 = /(((\xed\xa0\x80))\x02\xed\xb0\x80)/mudsiy;
FuzzerInjectionPoint(8);
const v10 = v7.__proto__;
FuzzerInjectionPoint(9);
for (let i12 = 0; i12 < 9; i12++) {
FuzzerInjectionPoint(10);
    const v18 = v9.multiline;
FuzzerInjectionPoint(11);
    v18 && v18;
FuzzerInjectionPoint(12);
    let v20;
FuzzerInjectionPoint(13);
    try { v20 = v10(i12); } catch (e) {}
FuzzerInjectionPoint(14);
    i12 = v20;
FuzzerInjectionPoint(15);
    try { v20("boolean", v20, v20); } catch (e) {}
FuzzerInjectionPoint(16);
    let v22;
FuzzerInjectionPoint(17);
    try { v22 = v20(v7, v18); } catch (e) {}
FuzzerInjectionPoint(18);
    v22 ?? v22;
FuzzerInjectionPoint(19);
    const v24 = ("toString")[v20];
FuzzerInjectionPoint(20);
    v24 ?? v24;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
new Array(1000);
FuzzerInjectionPoint(23);
const v31 = {

    set a(a30) {
FuzzerInjectionPoint(25);
    },

};
FuzzerInjectionPoint(27);
const v34 = new Int8Array(674);
FuzzerInjectionPoint(28);
new Uint8ClampedArray(1015);
FuzzerInjectionPoint(29);
const v39 = new BigUint64Array(6);
FuzzerInjectionPoint(30);
function f40(a41, a42, a43, a44) {
FuzzerInjectionPoint(31);
    return a44;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
f40(6, 1015, Array, 6);
FuzzerInjectionPoint(34);
/foo(?<!bar)baz/dvsiy;
FuzzerInjectionPoint(35);
/N(?:a?)+/i;
FuzzerInjectionPoint(36);
/abc+?1b?/iy;
FuzzerInjectionPoint(37);
v34[BigUint64Array];
FuzzerInjectionPoint(38);
[v3] = "boolean";
FuzzerInjectionPoint(39);
new Float32Array(2835);
FuzzerInjectionPoint(40);
function f53(a54, a55, a56, a57) {
FuzzerInjectionPoint(41);
    function F58(a60, a61, a62) {
FuzzerInjectionPoint(42);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(43);
        this.a = v39;
FuzzerInjectionPoint(44);
    }
FuzzerInjectionPoint(45);
    new F58(1000, Uint8ClampedArray, 6);
FuzzerInjectionPoint(46);
    new F58(6, BigUint64Array, 1000);
FuzzerInjectionPoint(47);
    new F58(a56, BigUint64Array, 1015);
FuzzerInjectionPoint(48);
    const v80 = {

        p(a67, a68, a69, a70) {
FuzzerInjectionPoint(50);
            for (let v71 = 0; v71 < 100; v71++) {
FuzzerInjectionPoint(51);
                super[a70] = a69;
FuzzerInjectionPoint(52);
                let v73 = this[Symbol.unscopables];
FuzzerInjectionPoint(53);
                v73 = a69;
FuzzerInjectionPoint(54);
                Array(a68);
FuzzerInjectionPoint(55);
            }
FuzzerInjectionPoint(56);
            return 1000;
FuzzerInjectionPoint(57);
        },

        e: v39,

        g: a56,

        valueOf(a76, a77, a78) {
FuzzerInjectionPoint(61);
            a77 >= a56;
FuzzerInjectionPoint(62);
            return 6;
FuzzerInjectionPoint(63);
        },

    };
FuzzerInjectionPoint(65);
    return a57;
FuzzerInjectionPoint(66);
}