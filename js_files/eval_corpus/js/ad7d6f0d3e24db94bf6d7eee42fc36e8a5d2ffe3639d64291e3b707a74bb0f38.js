
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(7);
const v2 = new Date(v0);
FuzzerInjectionPoint(8);
v2.c <<= undefined;
FuzzerInjectionPoint(9);
const v6 = this.Intl;
FuzzerInjectionPoint(10);
new Int16Array(536870888);
FuzzerInjectionPoint(11);
const t14 = v6.Locale;
FuzzerInjectionPoint(12);
new t14("object");