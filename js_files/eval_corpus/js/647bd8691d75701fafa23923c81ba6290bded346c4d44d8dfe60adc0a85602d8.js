
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = -4;
FuzzerInjectionPoint(3);
    const v13 = {

        c: 1.7976931348623157e+308,

        g: -4.0,

        b: 1.7976931348623157e+308,

        valueOf(a5) {
FuzzerInjectionPoint(8);
            a5[v1] *= -4.0;
FuzzerInjectionPoint(9);
            let v8 = -1.7976931348623157e+308;
FuzzerInjectionPoint(10);
            Math.fround(v1);
FuzzerInjectionPoint(11);
            v8--;
FuzzerInjectionPoint(12);
            -4.0 % this;
FuzzerInjectionPoint(13);
            return ++v1;
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    return v13;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v14 = f0();
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
2132 + 2132;
FuzzerInjectionPoint(22);
try { (2132).slice(2132, v14); } catch (e) {}
FuzzerInjectionPoint(23);
new Uint32Array(2);
FuzzerInjectionPoint(24);
new Float32Array(3998);
FuzzerInjectionPoint(25);
function f27() {
FuzzerInjectionPoint(26);
    const v34 = {

        ...null,

        set b(a29) {
FuzzerInjectionPoint(29);
        },

        __proto__: null,

        b: null,

        [null]: null,

        e: null,

        n() {
FuzzerInjectionPoint(35);
            new WeakMap();
FuzzerInjectionPoint(36);
            super.b;
FuzzerInjectionPoint(37);
        },

    };
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
f27();
FuzzerInjectionPoint(41);
f27();
FuzzerInjectionPoint(42);
f27();
FuzzerInjectionPoint(43);
class C39 {

}
FuzzerInjectionPoint(45);
function f40(a41, a42, a43, a44) {
FuzzerInjectionPoint(46);
    const v45 = a41.__lookupGetter__;
FuzzerInjectionPoint(47);
    try { new v45(); } catch (e) {}
FuzzerInjectionPoint(48);
    a43 ?? a43;
FuzzerInjectionPoint(49);
    a44 ?? a44;
FuzzerInjectionPoint(50);
    return { 10000: C39 };
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
f40(C39, f40(C39, "3"));
FuzzerInjectionPoint(53);
Int32Array.bind(f0);
FuzzerInjectionPoint(54);
const v57 = new Int32Array(15);
FuzzerInjectionPoint(55);
try { v57.join(v57); } catch (e) {}
FuzzerInjectionPoint(56);
0 ?? 0;
FuzzerInjectionPoint(57);
Uint8ClampedArray.f = Uint8ClampedArray;
FuzzerInjectionPoint(58);
const v63 = /\11a/mdsgi;
FuzzerInjectionPoint(59);
try { ("sync").trimEnd(); } catch (e) {}
FuzzerInjectionPoint(60);
SharedArrayBuffer.__proto__ = v63;
FuzzerInjectionPoint(61);
function F69(a71) {
FuzzerInjectionPoint(62);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(63);
}
FuzzerInjectionPoint(64);
class C72 extends F69 {

}