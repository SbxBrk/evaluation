
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(7);
v1.exports;
FuzzerInjectionPoint(8);
class C3 {

}
FuzzerInjectionPoint(10);
class C5 {

    static [-1748734470];

}
FuzzerInjectionPoint(13);
new C5();
FuzzerInjectionPoint(14);
function f8(a9) {
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f8 !== f8;
FuzzerInjectionPoint(17);
[-1.7397840425182274];
FuzzerInjectionPoint(18);
[6.696269332663241e+307,-766.6318982162223,1.0];
FuzzerInjectionPoint(19);
function f14(a15) {
FuzzerInjectionPoint(20);
    for (let i = 0; i < 10; i++) {
FuzzerInjectionPoint(21);
        function f16(a17, a18, a19) {
FuzzerInjectionPoint(22);
        }
FuzzerInjectionPoint(23);
        const v22 = new Float64Array(512);
FuzzerInjectionPoint(24);
        for (const v25 in v22) {
FuzzerInjectionPoint(25);
            Array(1820);
FuzzerInjectionPoint(26);
        }
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f14();