
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int32Array(61);
FuzzerInjectionPoint(2);
const v5 = new Uint8ClampedArray(1088);
FuzzerInjectionPoint(3);
BigInt64Array.prototype = BigInt64Array;
FuzzerInjectionPoint(4);
const v8 = new BigInt64Array(4);
FuzzerInjectionPoint(5);
try { v8.findIndex(Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(6);
const t5 = "-1024";
FuzzerInjectionPoint(7);
t5[4] = "-1024";
FuzzerInjectionPoint(8);
2 === 2;
FuzzerInjectionPoint(9);
Uint8ClampedArray.name;
FuzzerInjectionPoint(10);
new Uint8ClampedArray();
FuzzerInjectionPoint(11);
class C24 {

}
FuzzerInjectionPoint(13);
const v25 = new C24();
FuzzerInjectionPoint(14);
v25.g = v25;
FuzzerInjectionPoint(15);
function f26(a27, a28) {
FuzzerInjectionPoint(16);
    a27.g;
FuzzerInjectionPoint(17);
    a28.g = a28;
FuzzerInjectionPoint(18);
    let v30;
FuzzerInjectionPoint(19);
    try { v30 = a28.propertyIsEnumerable(-999583.6677010162); } catch (e) {}
FuzzerInjectionPoint(20);
    !v30;
FuzzerInjectionPoint(21);
    Object.defineProperty(v25, "d", { get: f26, set: f26 });
FuzzerInjectionPoint(22);
    %VerifyType(a27);
FuzzerInjectionPoint(23);
    const t22 = "string";
FuzzerInjectionPoint(24);
    t22[30] = v25;
FuzzerInjectionPoint(25);
    const v32 = v5.length;
FuzzerInjectionPoint(26);
    function F33(a35, a36, a37) {
FuzzerInjectionPoint(27);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(28);
        this.f = a36;
FuzzerInjectionPoint(29);
        this.b = Float32Array;
FuzzerInjectionPoint(30);
        this.h = a36;
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    new F33("string", 61, v30);
FuzzerInjectionPoint(33);
    new F33(v30, a27, -15);
FuzzerInjectionPoint(34);
    new F33("string", v30, v32);
FuzzerInjectionPoint(35);
    a27[16] = a27;
FuzzerInjectionPoint(36);
    a28[16];
FuzzerInjectionPoint(37);
    a28[16] = a28;
FuzzerInjectionPoint(38);
    const v42 = {};
FuzzerInjectionPoint(39);
    const v43 = [v42];
FuzzerInjectionPoint(40);
    v43[0];
FuzzerInjectionPoint(41);
    let v45;
FuzzerInjectionPoint(42);
    try { v45 = v43.splice(-15, a27); } catch (e) {}
FuzzerInjectionPoint(43);
    const v46 = v45?.__defineSetter__;
FuzzerInjectionPoint(44);
    try { new v46(a27, a27); } catch (e) {}
FuzzerInjectionPoint(45);
    let v48 = -1922237579;
FuzzerInjectionPoint(46);
    v48++;
FuzzerInjectionPoint(47);
    const v51 = 624027491 + 624027491;
FuzzerInjectionPoint(48);
    v51 + v51;
FuzzerInjectionPoint(49);
    v42.h = v42;
FuzzerInjectionPoint(50);
    return v42;
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
f26.caller = f26;
FuzzerInjectionPoint(53);
const v53 = f26(v25, C24);
FuzzerInjectionPoint(54);
const v54 = v53?.propertyIsEnumerable;
FuzzerInjectionPoint(55);
try { new v54(Int32Array); } catch (e) {}
FuzzerInjectionPoint(56);
const v57 = new Float32Array();
FuzzerInjectionPoint(57);
v57.__proto__;
FuzzerInjectionPoint(58);
Array(11);
FuzzerInjectionPoint(59);
const v62 = Array.prototype;
FuzzerInjectionPoint(60);
try { v62.p(v62); } catch (e) {}
FuzzerInjectionPoint(61);
class C64 {

    constructor(a66, a67) {
FuzzerInjectionPoint(63);
        try { this.hasOwnProperty(); } catch (e) {}
FuzzerInjectionPoint(64);
        a67 ?? a67;
FuzzerInjectionPoint(65);
        this.e(a66, this);
FuzzerInjectionPoint(66);
        f26(this, v53);
FuzzerInjectionPoint(67);
        %OptimizeFunctionOnNextCall(f26);
FuzzerInjectionPoint(68);
    }

    static get e() {
FuzzerInjectionPoint(70);
        super.c;
FuzzerInjectionPoint(71);
        return 2.2250738585072014e-308;
FuzzerInjectionPoint(72);
    }

    e = f26;

    static ["asyncIterator"];

    static #c = 4;

    #f = 4;

}
FuzzerInjectionPoint(78);
C64.name = C64;
FuzzerInjectionPoint(79);
new C64(C24);
FuzzerInjectionPoint(80);
gc();
FuzzerInjectionPoint(81);
for (let i86 = 0; i86 < 4; i86++) {
FuzzerInjectionPoint(82);
}
FuzzerInjectionPoint(83);
new C64(v53);