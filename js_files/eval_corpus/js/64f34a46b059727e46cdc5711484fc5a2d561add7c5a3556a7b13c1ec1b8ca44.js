
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(2);
const v1 = [-16787,-1098236850];
FuzzerInjectionPoint(3);
const v2 = [1073741824,36407,-29042,-10,-39735];
FuzzerInjectionPoint(4);
function F3(a5, a6) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    this.f = a5;
FuzzerInjectionPoint(7);
    this.g = a5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F3(v1, v0);
FuzzerInjectionPoint(10);
new F3(v0, v0);
FuzzerInjectionPoint(11);
const v9 = new F3(v0, v0);
FuzzerInjectionPoint(12);
[v9,v1,[v0,1e-15,0.7445986454425726,v1,-207.33561035990272],-207.33561035990272,v2];
FuzzerInjectionPoint(13);
[-207.33561035990272,v1];
FuzzerInjectionPoint(14);
const v19 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

    0x02, 0x60, 0x06, 0x7D, 0x7E, 0x7E, 0x7E, 0x7D, 0x7E, 0x00,

    0x60, 0x01, 0x7C, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00,

    0x05, 0x03, 0x01, 0x04, 0x07, 0x0D, 0x05, 0x02, 0x00, 0x00,

    0x00, 0x01, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01,

    0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(22);
v19.exports;
FuzzerInjectionPoint(23);
gc();