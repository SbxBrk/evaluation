
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.d = -2;
FuzzerInjectionPoint(4);
    const t3 = -2;
FuzzerInjectionPoint(5);
    t3.b = -2;
FuzzerInjectionPoint(6);
    this.f = -2;
FuzzerInjectionPoint(7);
    let v4 = 7;
FuzzerInjectionPoint(8);
    Math.log2(v4);
FuzzerInjectionPoint(9);
    function F6() {
FuzzerInjectionPoint(10);
        if (!new.target) { throw 'must be called with new'; }

        this?.__lookupGetter__;

    }
FuzzerInjectionPoint(13);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(14);
        a10 <= a10;
FuzzerInjectionPoint(15);
        a12--;

        const v18 = {

            [a10](a16, a17) {
FuzzerInjectionPoint(18);
            },

        };
FuzzerInjectionPoint(20);
        return a10;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    this + this;
FuzzerInjectionPoint(23);
    !this;
FuzzerInjectionPoint(24);
    --v4;
FuzzerInjectionPoint(25);
}

new Uint32Array(16);

new WeakSet();

new F0();
FuzzerInjectionPoint(29);
new F0();
FuzzerInjectionPoint(30);
const v31 = new Int8Array();

v31.join(BigInt64Array).toUpperCase();

new F0();
FuzzerInjectionPoint(33);
const v37 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A,

    0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x07, 0x01, 0x03,

    0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x01,

    0x00,

])));
FuzzerInjectionPoint(40);
v37.exports;
FuzzerInjectionPoint(41);
Reflect.construct(F0, [], F0);

new Int16Array(256);
FuzzerInjectionPoint(43);
gc();
FuzzerInjectionPoint(44);
class C46 {

}
FuzzerInjectionPoint(46);
function f49(a50, a51) {
FuzzerInjectionPoint(47);
    const v52 = {

        [a50]: a50,

        d: WeakSet,

        [WeakSet]: a51,

        h: "Dpc",

        [a51]: WeakSet,

        b: C46,

    };
FuzzerInjectionPoint(55);
}

f49(C46, C46);
FuzzerInjectionPoint(57);
new Int8Array(4096);
FuzzerInjectionPoint(58);
new Int8Array(Int8Array);
FuzzerInjectionPoint(59);
new Map();
FuzzerInjectionPoint(60);
const v62 = %WasmStruct();