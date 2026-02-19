
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    #c;

    o(a5) {
FuzzerInjectionPoint(4);
        new BigUint64Array(4018);
FuzzerInjectionPoint(5);
        new Uint8ClampedArray(1024);
FuzzerInjectionPoint(6);
        const v14 = new BigUint64Array(10);
FuzzerInjectionPoint(7);
        return v14;
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
const v15 = new C3();
FuzzerInjectionPoint(11);
const v16 = new C3();
FuzzerInjectionPoint(12);
const v17 = new C3();
FuzzerInjectionPoint(13);
function f18(a19, a20, a21, a22) {
FuzzerInjectionPoint(14);
    const v40 = {

        c: -1073741824,

        e: C3,

        __proto__: a21,

        MIN_SAFE_INTEGER: C3,

        p(a24, a25, a26) {
FuzzerInjectionPoint(20);
            function f27(a28, a29, a30) {
FuzzerInjectionPoint(21);
                function f32(a33) {
FuzzerInjectionPoint(22);
                    try { this.valueOf(this, a19); } catch (e) {}
FuzzerInjectionPoint(23);
                }
FuzzerInjectionPoint(24);
                this.onmessage = f32;
FuzzerInjectionPoint(25);
                v16[a29] **= a29;
FuzzerInjectionPoint(26);
            }
FuzzerInjectionPoint(27);
            const v37 = [a22,"substring","function"];
FuzzerInjectionPoint(28);
            new Worker(f27, { arguments: v37, type: "function" });
FuzzerInjectionPoint(29);
            return a19;
FuzzerInjectionPoint(30);
        },

    };
FuzzerInjectionPoint(32);
    return v40;
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
const v41 = f18(v15, v15, v16, C3);
FuzzerInjectionPoint(35);
f18(v15, C3, v41, v16);
FuzzerInjectionPoint(36);
f18(v17, "substring", v41, v17);
FuzzerInjectionPoint(37);
const v46 = new Int8Array(128);
FuzzerInjectionPoint(38);
function f47() {
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
v46.valueOf = f47;
FuzzerInjectionPoint(41);
new Int32Array(2);
FuzzerInjectionPoint(42);
3 | 3;
FuzzerInjectionPoint(43);
Uint8ClampedArray.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(44);
Uint8ClampedArray.f = Uint8ClampedArray;
FuzzerInjectionPoint(45);
const v56 = new Uint8ClampedArray(3);
FuzzerInjectionPoint(46);
const v57 = v56[1];
FuzzerInjectionPoint(47);
v57 + v57;
FuzzerInjectionPoint(48);
new Uint8ClampedArray(16);
FuzzerInjectionPoint(49);
class C62 {

}
FuzzerInjectionPoint(51);
const v64 = C62.prototype.__defineGetter__;
FuzzerInjectionPoint(52);
try { new v64(Uint8ClampedArray, Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(53);
class C66 extends C62 {

}
FuzzerInjectionPoint(55);
function f67(a68, a69) {
FuzzerInjectionPoint(56);
    const v70 = { e: C66 };
FuzzerInjectionPoint(57);
    const v71 = v70.e;
FuzzerInjectionPoint(58);
    try { v71.apply(16, a68); } catch (e) {}
FuzzerInjectionPoint(59);
    const v73 = new v71();
FuzzerInjectionPoint(60);
    const t59 = v73.constructor;
FuzzerInjectionPoint(61);
    const v75 = new t59();
FuzzerInjectionPoint(62);
    const t61 = v75.constructor;
FuzzerInjectionPoint(63);
    new t61();
FuzzerInjectionPoint(64);
    const v79 = (v70 ?? v70)?.e;
FuzzerInjectionPoint(65);
    try { new v79(); } catch (e) {}
FuzzerInjectionPoint(66);
}
FuzzerInjectionPoint(67);
try { f67(); } catch (e) {}
FuzzerInjectionPoint(68);
f67();
FuzzerInjectionPoint(69);
%OptimizeMaglevOnNextCall(f67);
FuzzerInjectionPoint(70);
f67();
FuzzerInjectionPoint(71);
function f85() {
FuzzerInjectionPoint(72);
    let v87;
FuzzerInjectionPoint(73);
    try { v87 = Uint8Array.at(); } catch (e) {}
FuzzerInjectionPoint(74);
    const v88 = new Uint8Array(v87, 8);
FuzzerInjectionPoint(75);
    v88.length;
FuzzerInjectionPoint(76);
    v88[264] = v87;
FuzzerInjectionPoint(77);
    g = 8;
FuzzerInjectionPoint(78);
    return 8;
FuzzerInjectionPoint(79);
}
FuzzerInjectionPoint(80);
f85();
FuzzerInjectionPoint(81);
f85();
FuzzerInjectionPoint(82);
%OptimizeMaglevOnNextCall(f85);
FuzzerInjectionPoint(83);
f85();