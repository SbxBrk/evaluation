
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Map.f = Map;
FuzzerInjectionPoint(2);
Map.g = Map;
FuzzerInjectionPoint(3);
const v4 = new Map();
FuzzerInjectionPoint(4);
let v5;
FuzzerInjectionPoint(5);
try { v5 = v4.values(); } catch (e) {}
FuzzerInjectionPoint(6);
try { v5.next(); } catch (e) {}
FuzzerInjectionPoint(7);
const v7 = [Map];
FuzzerInjectionPoint(8);
[[1073741823,v7,v7,-5,Map]];
FuzzerInjectionPoint(9);
65537n == 65537n;
FuzzerInjectionPoint(10);
const v17 = { maxByteLength: 2992168193 };
FuzzerInjectionPoint(11);
new ArrayBuffer(128);
FuzzerInjectionPoint(12);
10 ^ 10;
FuzzerInjectionPoint(13);
function F24(a26, a27, a28) {
FuzzerInjectionPoint(14);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(15);
    gc();
FuzzerInjectionPoint(16);
    new Int32Array(7);
FuzzerInjectionPoint(17);
    new Int32Array();
FuzzerInjectionPoint(18);
    let v39 = 10;
FuzzerInjectionPoint(19);
    v39--;
FuzzerInjectionPoint(20);
    const v42 = v39 == 0;
FuzzerInjectionPoint(21);
    const v43 = { done: v42, value: v39 };
FuzzerInjectionPoint(22);
    try { this.hasOwnProperty(); } catch (e) {}
FuzzerInjectionPoint(23);
    a26 >>> a26;
FuzzerInjectionPoint(24);
    let v46;
FuzzerInjectionPoint(25);
    try { v46 = this.__defineSetter__(Uint8ClampedArray, a26); } catch (e) {}
FuzzerInjectionPoint(26);
    const e = 618435469;
FuzzerInjectionPoint(27);
    function F48(a50, a51, a52) {
FuzzerInjectionPoint(28);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(29);
        this.h = a51;
FuzzerInjectionPoint(30);
        this.f = a50;
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    new F48();
FuzzerInjectionPoint(33);
    new Int16Array();
FuzzerInjectionPoint(34);
    new F48(v46);
FuzzerInjectionPoint(35);
    new F48(1073741823, Int8Array, 65537n);
FuzzerInjectionPoint(36);
    const v61 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x09, 0x01, 0x7D, 0x00, 0x43, 0x00, 0x00, 0x80, 0xFF,

        0x0B, 0x07, 0x07, 0x01, 0x03, 0x77, 0x67, 0x30, 0x03, 0x00,

        0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

    ])));
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
try { new F24(v4, 279n, v4); } catch (e) {}
FuzzerInjectionPoint(45);
try {
FuzzerInjectionPoint(46);
    v4.set(v5, 3);
FuzzerInjectionPoint(47);
} catch(e64) {
FuzzerInjectionPoint(48);
}
FuzzerInjectionPoint(49);
const v65 = new F24(10);
FuzzerInjectionPoint(50);
const v66 = v65?.constructor;
FuzzerInjectionPoint(51);
try { new v66(3, 6, v65); } catch (e) {}