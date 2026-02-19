
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];
FuzzerInjectionPoint(2);
new Uint8ClampedArray();
FuzzerInjectionPoint(3);
try { Int8Array.of(); } catch (e) {}
FuzzerInjectionPoint(4);
const v6 = new Int8Array(10);
FuzzerInjectionPoint(5);
const v9 = new Int16Array(512);
FuzzerInjectionPoint(6);
function F10() {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
try { Array.isArray(v6); } catch (e) {}
FuzzerInjectionPoint(10);
const v15 = Array instanceof F10;
FuzzerInjectionPoint(11);
v15 && v15;
FuzzerInjectionPoint(12);
const v17 = Array(255);
FuzzerInjectionPoint(13);
let v18;
FuzzerInjectionPoint(14);
try { v18 = v17.findIndex(Array); } catch (e) {}
FuzzerInjectionPoint(15);
v18 >>> v18;
FuzzerInjectionPoint(16);
new F10();
FuzzerInjectionPoint(17);
let v24;
FuzzerInjectionPoint(18);
try {
FuzzerInjectionPoint(19);
const t0 = 7;
FuzzerInjectionPoint(20);
v24 = t0(0, 34);
FuzzerInjectionPoint(21);
} catch (e) {}
FuzzerInjectionPoint(22);
v24 ?? v24;
FuzzerInjectionPoint(23);
switch (v15) {

}
FuzzerInjectionPoint(25);
const v26 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(31);
try { v26(v9); } catch (e) {}