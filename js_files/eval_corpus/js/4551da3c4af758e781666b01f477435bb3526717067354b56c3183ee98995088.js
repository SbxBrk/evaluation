
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /a0((((.).).).)D/ug;
FuzzerInjectionPoint(2);
class C3 {

}
FuzzerInjectionPoint(4);
const v4 = new C3();
FuzzerInjectionPoint(5);
v4[5];
FuzzerInjectionPoint(6);
let v6 = 0;
FuzzerInjectionPoint(7);
while (v6 < 8) {
FuzzerInjectionPoint(8);
    gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(9);
    v6++;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
new C3();
FuzzerInjectionPoint(12);
new C3();
FuzzerInjectionPoint(13);
const v19 = new BigUint64Array(512);
FuzzerInjectionPoint(14);
const v20 = v19.entries();
FuzzerInjectionPoint(15);
try { v20.reduce(); } catch (e) {}
FuzzerInjectionPoint(16);
const v24 = new Int8Array(129);
FuzzerInjectionPoint(17);
v24.constructor;
FuzzerInjectionPoint(18);
gc ?? gc;
FuzzerInjectionPoint(19);
function f29() {
FuzzerInjectionPoint(20);
    function f30(a31) {
FuzzerInjectionPoint(21);
        a31 ?? a31;
FuzzerInjectionPoint(22);
        ({}).__defineGetter__;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    const v35 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(30);
    const v36 = v35.constructor;
FuzzerInjectionPoint(31);
    let v37;
FuzzerInjectionPoint(32);
    try { v37 = v36(); } catch (e) {}
FuzzerInjectionPoint(33);
    v37 ?? v37;
FuzzerInjectionPoint(34);
    const v39 = v35.exports;
FuzzerInjectionPoint(35);
    v39.e = v39;
FuzzerInjectionPoint(36);
    return Uint8ClampedArray;
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
f29();
FuzzerInjectionPoint(39);
f29();
FuzzerInjectionPoint(40);
new Float64Array(gc);
FuzzerInjectionPoint(41);
%OptimizeMaglevOnNextCall(f29);
FuzzerInjectionPoint(42);
const v44 = f29();
FuzzerInjectionPoint(43);
try { new v44(f29, f29, Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(44);
-31328n;
FuzzerInjectionPoint(45);
class C49 {

    static [v0] = 727127252n;

    static c;

}
FuzzerInjectionPoint(49);
new C49();
FuzzerInjectionPoint(50);
new WeakSet();
FuzzerInjectionPoint(51);
const v54 = new Uint16Array();
FuzzerInjectionPoint(52);
v54.buffer.transfer();
FuzzerInjectionPoint(53);
const v57 = /xka\sc/mdvg;
FuzzerInjectionPoint(54);
try { v57.compile(C49, 1n); } catch (e) {}
FuzzerInjectionPoint(55);
function f59() {
FuzzerInjectionPoint(56);
    const v60 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(57);
    for (let v61 = 0; v61 < 5; v61++) {
FuzzerInjectionPoint(58);
        v60 === v60[v61];
FuzzerInjectionPoint(59);
    }
FuzzerInjectionPoint(60);
    return f59;
FuzzerInjectionPoint(61);
}
FuzzerInjectionPoint(62);
f59();
FuzzerInjectionPoint(63);
f59();