
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int32Array(1024);
FuzzerInjectionPoint(2);
new BigInt64Array(129);
FuzzerInjectionPoint(3);
new Uint8Array(512);
FuzzerInjectionPoint(4);
new Uint16Array(3654);
FuzzerInjectionPoint(5);
new Float32Array(6);
FuzzerInjectionPoint(6);
new Int16Array(3847);
FuzzerInjectionPoint(7);
const v18 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(8);
const v19 = [-16787,-1098236850];
FuzzerInjectionPoint(9);
const v20 = [1073741824,36407,-29042,-10,-39735];
FuzzerInjectionPoint(10);
function F21(a23, a24) {
FuzzerInjectionPoint(11);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(12);
    this.f = a23;
FuzzerInjectionPoint(13);
    this.g = a23;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
new F21(v19, v18);
FuzzerInjectionPoint(16);
new F21(v18, v18);
FuzzerInjectionPoint(17);
const v27 = new F21(v18, v18);
FuzzerInjectionPoint(18);
[v27,v19,[v18,1e-15,0.7445986454425726,v19,-207.33561035990272],-207.33561035990272,v20];
FuzzerInjectionPoint(19);
[-207.33561035990272,v19];
FuzzerInjectionPoint(20);
const v37 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

    0x02, 0x60, 0x06, 0x7D, 0x7E, 0x7E, 0x7E, 0x7D, 0x7E, 0x00,

    0x60, 0x01, 0x7C, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00,

    0x05, 0x03, 0x01, 0x04, 0x07, 0x0D, 0x05, 0x02, 0x00, 0x00,

    0x00, 0x01, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01,

    0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(28);
v37.exports;
FuzzerInjectionPoint(29);
gc();