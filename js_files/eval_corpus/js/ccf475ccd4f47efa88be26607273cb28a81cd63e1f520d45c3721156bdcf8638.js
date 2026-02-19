
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -1000.0;
FuzzerInjectionPoint(2);
class C3 {

    static {
FuzzerInjectionPoint(4);
        try { new this(); } catch (e) {}
FuzzerInjectionPoint(5);
        let v7;
FuzzerInjectionPoint(6);
        try {
FuzzerInjectionPoint(7);
        const t0 = "a";
FuzzerInjectionPoint(8);
        v7 = t0(false, -2.0, -2.0, "a");
FuzzerInjectionPoint(9);
        } catch (e) {}
FuzzerInjectionPoint(10);
        v7 ?? v7;
FuzzerInjectionPoint(11);
        super.f = this;
FuzzerInjectionPoint(12);
    }

    set e(a10) {
FuzzerInjectionPoint(14);
        Object.defineProperty(this, "h", { configurable: true, value: "a" });
FuzzerInjectionPoint(15);
        const v14 = %WasmArray();
FuzzerInjectionPoint(16);
        const v19 = new ArrayBuffer(1024, { maxByteLength: 1073741825 });
FuzzerInjectionPoint(17);
        6n & -268435456n;
FuzzerInjectionPoint(18);
        new WeakSet();
FuzzerInjectionPoint(19);
        try {
FuzzerInjectionPoint(20);
            new WeakSet(v19);
FuzzerInjectionPoint(21);
        } catch(e25) {
FuzzerInjectionPoint(22);
        }
FuzzerInjectionPoint(23);
        new Uint8ClampedArray(v19);
FuzzerInjectionPoint(24);
    }

}
FuzzerInjectionPoint(26);
new Array(11);
FuzzerInjectionPoint(27);
const v30 = C3[3300];
FuzzerInjectionPoint(28);
v0 = v30;
FuzzerInjectionPoint(29);
const v31 = new C3();
FuzzerInjectionPoint(30);
v31[8] = v30;
FuzzerInjectionPoint(31);
new C3();
FuzzerInjectionPoint(32);
new C3();
FuzzerInjectionPoint(33);
Float32Array.prototype = Float32Array;
FuzzerInjectionPoint(34);
const v39 = new Float32Array(129);
FuzzerInjectionPoint(35);
const v40 = Array.prototype;
FuzzerInjectionPoint(36);
v40.p = -2.0;
FuzzerInjectionPoint(37);
try { v40.p(v40); } catch (e) {}
FuzzerInjectionPoint(38);
const v42 = Array(v0);
FuzzerInjectionPoint(39);
v31[8] = v42;
FuzzerInjectionPoint(40);
v39[58];
FuzzerInjectionPoint(41);
const v49 = new Uint16Array(6);
FuzzerInjectionPoint(42);
v49[3];
FuzzerInjectionPoint(43);
let v53;
FuzzerInjectionPoint(44);
try { v53 = Float32Array.from(-2.0); } catch (e) {}
FuzzerInjectionPoint(45);
const v54 = new Float32Array(3834);
FuzzerInjectionPoint(46);
class C56 {

}
FuzzerInjectionPoint(48);
try { new C56(); } catch (e) {}
FuzzerInjectionPoint(49);
class C58 extends C56 {

}
FuzzerInjectionPoint(51);
let v59;
FuzzerInjectionPoint(52);
try { v59 = new C58(); } catch (e) {}
FuzzerInjectionPoint(53);
const v60 = {

    c: C58,

    f: -2.0,

    e: v59,

    ...v54,

    g: 129,

    ...v53,

    __proto__: C56,

    ["268435456"]: C56,

};
FuzzerInjectionPoint(63);
class C61 {

    1189984680;

    ["268435456"] = "268435456";

}
FuzzerInjectionPoint(67);
new C61();
FuzzerInjectionPoint(68);
class C63 extends C61 {

    static #a = 11;

    1 = v42;

    d = C61;

    static #d = Array;

    static #f = Uint16Array;

}
FuzzerInjectionPoint(75);
new C63();