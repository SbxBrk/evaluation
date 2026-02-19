
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = 7n;
FuzzerInjectionPoint(2);
let v5 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x03, 0x01,

    0x04, 0x06, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01,

    0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(8);
v5.exports;
FuzzerInjectionPoint(9);
v2 **= v2;
FuzzerInjectionPoint(10);
function F9(a11, a12) {
FuzzerInjectionPoint(11);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(12);
    this.e = a12;
FuzzerInjectionPoint(13);
    this.b = a12;
FuzzerInjectionPoint(14);
    this.f = 1073741824;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
new F9(1073741824, 6n);
FuzzerInjectionPoint(17);
new F9(3, v2);
FuzzerInjectionPoint(18);
new F9(-2120800165, -8n);
FuzzerInjectionPoint(19);
let v16 = 0;
FuzzerInjectionPoint(20);
do {
FuzzerInjectionPoint(21);
    v5--;
FuzzerInjectionPoint(22);
    -(-1e-15);
FuzzerInjectionPoint(23);
    +-16;
FuzzerInjectionPoint(24);
    Math.min(F9);
FuzzerInjectionPoint(25);
    v16++;
FuzzerInjectionPoint(26);
} while (v16 < 2)
FuzzerInjectionPoint(27);
function f27() {
FuzzerInjectionPoint(28);
    return 1073741824;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
[7.45208699168241,1000000000.0];
FuzzerInjectionPoint(31);
[-2.2250738585072014e-308,2.0,-926016.5092429816,-3.0,2.0,-3.9657670518394568];
FuzzerInjectionPoint(32);
let v30 = 0;
FuzzerInjectionPoint(33);
while (v30 < 3) {
FuzzerInjectionPoint(34);
    const v33 = %WasmStruct();
FuzzerInjectionPoint(35);
    v30++;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
[-0.0,-1000000000.0,1e-15,0.5313659165987062,0.0,1000000000000.0,0.93897054501717,825793.5581586456,608453.616276549];
FuzzerInjectionPoint(38);
Object.defineProperty(Array(), 1485219502, { value: -2.220446049250313e-16 });