
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new WeakMap();
FuzzerInjectionPoint(2);
const v5 = [-865879.4747004735];
FuzzerInjectionPoint(3);
v5.pop();
FuzzerInjectionPoint(4);
v5[1] = 6.483025321840426;
FuzzerInjectionPoint(5);
v5.unshift(4294967296);
FuzzerInjectionPoint(6);
new BigUint64Array(5);
FuzzerInjectionPoint(7);
new Int16Array(2622);
FuzzerInjectionPoint(8);
new Int8Array(1070);
FuzzerInjectionPoint(9);
new Int32Array(1103295661);
FuzzerInjectionPoint(10);
function f29(a30, a31, a32) {
FuzzerInjectionPoint(11);
    const v36 = {

        next() {
FuzzerInjectionPoint(13);
            return a30;
FuzzerInjectionPoint(14);
        },

        set a(a35) {
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    let v37;
FuzzerInjectionPoint(19);
    try { v37 = v36.next(); } catch (e) {}
FuzzerInjectionPoint(20);
    return v37;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
("undefined").matchAll("function");
FuzzerInjectionPoint(23);
["undefined","undefined","undefined","undefined"];
FuzzerInjectionPoint(24);
const v48 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x06,

    0x01, 0x60, 0x02, 0x7C, 0x7F, 0x00, 0x03, 0x02, 0x01, 0x00,

    0x04, 0x01, 0x00, 0x05, 0x01, 0x00, 0x06, 0x0D, 0x01, 0x7C,

    0x00, 0x44, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x14, 0xC0,

    0x0B, 0x07, 0x0C, 0x02, 0x02, 0x77, 0x30, 0x00, 0x00, 0x03,

    0x77, 0x67, 0x30, 0x03, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x04,

    0x01, 0x02, 0x00, 0x0B,

])));
FuzzerInjectionPoint(33);
new Float32Array(1103295661);
FuzzerInjectionPoint(34);
function f50() {
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
f50();