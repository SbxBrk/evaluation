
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
        new Uint8ClampedArray(v19);
FuzzerInjectionPoint(18);
    }

}
FuzzerInjectionPoint(20);
new Array(11);
FuzzerInjectionPoint(21);
v0 = C3[3300];
FuzzerInjectionPoint(22);
const v26 = new C3();
FuzzerInjectionPoint(23);
new C3();
FuzzerInjectionPoint(24);
new C3();
FuzzerInjectionPoint(25);
Float32Array.prototype = Float32Array;
FuzzerInjectionPoint(26);
const v34 = new Float32Array(129);
FuzzerInjectionPoint(27);
const v35 = Array.prototype;
FuzzerInjectionPoint(28);
try { v35.p(v35); } catch (e) {}
FuzzerInjectionPoint(29);
v26[8] = Array(v0);
FuzzerInjectionPoint(30);
v34[58];
FuzzerInjectionPoint(31);
const v44 = new Uint16Array(6);
FuzzerInjectionPoint(32);
v44[3];
FuzzerInjectionPoint(33);
let v48;
FuzzerInjectionPoint(34);
try { v48 = Float32Array.from(-2.0); } catch (e) {}
FuzzerInjectionPoint(35);
const v49 = new Float32Array(3834);
FuzzerInjectionPoint(36);
class C51 {

}
FuzzerInjectionPoint(38);
try { new C51(); } catch (e) {}
FuzzerInjectionPoint(39);
class C53 extends C51 {

}
FuzzerInjectionPoint(41);
let v54;
FuzzerInjectionPoint(42);
try { v54 = new C53(); } catch (e) {}
FuzzerInjectionPoint(43);
const v55 = {

    c: C53,

    f: -2.0,

    e: v54,

    ...v49,

    g: 129,

    ...v48,

    __proto__: C51,

    ["268435456"]: C51,

};
FuzzerInjectionPoint(53);
class C56 {

    1189984680;

    ["268435456"] = "268435456";

}
FuzzerInjectionPoint(57);
new C56();
FuzzerInjectionPoint(58);
class C58 extends C56 {

}