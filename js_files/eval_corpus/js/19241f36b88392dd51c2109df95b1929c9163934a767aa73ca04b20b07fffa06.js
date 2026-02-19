
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [65537n,65537n,10n,65537n,65537n];
FuzzerInjectionPoint(2);
const v4 = [v3,4n,v3,65537n,10n];
FuzzerInjectionPoint(3);
[4n,v4,v4];
FuzzerInjectionPoint(4);
function f7(a8, a9) {
FuzzerInjectionPoint(5);
    const v10 = a9 & a9;
FuzzerInjectionPoint(6);
    const v36 = {

        e: 65537n,

        f: a9,

        get b() {
FuzzerInjectionPoint(10);
            return this;
FuzzerInjectionPoint(11);
        },

        __proto__: 10n,

        valueOf(a13, a14, a15, a16) {
FuzzerInjectionPoint(14);
            super[10n] = a15;
FuzzerInjectionPoint(15);
            function f17(a18, a19) {
FuzzerInjectionPoint(16);
                Math.random();
FuzzerInjectionPoint(17);
                new Uint32Array(Uint32Array);
FuzzerInjectionPoint(18);
                Math.cos(a18);
FuzzerInjectionPoint(19);
                Math.log(a19);
FuzzerInjectionPoint(20);
                Math.tan(a13);
FuzzerInjectionPoint(21);
            }
FuzzerInjectionPoint(22);
            const v29 = new Promise(f17);
FuzzerInjectionPoint(23);
            const b = a13;
FuzzerInjectionPoint(24);
            try {
FuzzerInjectionPoint(25);
                new f17(b, v10);
FuzzerInjectionPoint(26);
            } catch(e35) {
FuzzerInjectionPoint(27);
            }
FuzzerInjectionPoint(28);
            return v29;
FuzzerInjectionPoint(29);
        },

    };
FuzzerInjectionPoint(31);
    v36.f = v36;
FuzzerInjectionPoint(32);
    const v40 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

        0x02, 0x60, 0x06, 0x7D, 0x7E, 0x7E, 0x7E, 0x7D, 0x7E, 0x00,

        0x60, 0x01, 0x7C, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00,

        0x05, 0x03, 0x01, 0x04, 0x07, 0x0D, 0x05, 0x02, 0x00, 0x00,

        0x00, 0x01, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01,

        0x00, 0x0A, 0x01, 0x00,

    ])));
FuzzerInjectionPoint(40);
    const v41 = v40?.constructor;
FuzzerInjectionPoint(41);
    try { new v41(a8); } catch (e) {}
FuzzerInjectionPoint(42);
    v40.b = v40;
FuzzerInjectionPoint(43);
    const v43 = v40.exports;
FuzzerInjectionPoint(44);
    v43.g = v43;
FuzzerInjectionPoint(45);
    return v36;
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
f7.length;
FuzzerInjectionPoint(48);
f7(v4, 4n);
FuzzerInjectionPoint(49);
const v46 = f7(v4, 10n);
FuzzerInjectionPoint(50);
const v47 = f7(v4, 65537n);
FuzzerInjectionPoint(51);
v47.f = v47;
FuzzerInjectionPoint(52);
const v49 = [65537n,v46,v4,[4n,v46]];
FuzzerInjectionPoint(53);
v49.h = v49;
FuzzerInjectionPoint(54);
[f7,v46];
FuzzerInjectionPoint(55);
function f51() {
FuzzerInjectionPoint(56);
    return f51;
FuzzerInjectionPoint(57);
}
FuzzerInjectionPoint(58);
const v54 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x05,

    0x01, 0x60, 0x00, 0x01, 0x70, 0x02, 0x18, 0x01, 0x07, 0x69,

    0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70,

    0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F, 0x76, 0x35, 0x31, 0x00,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x07, 0x02, 0x70, 0x00, 0x0A,

    0x70, 0x00, 0x0A, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07,

    0x0D, 0x02, 0x03, 0x77, 0x74, 0x30, 0x01, 0x00, 0x03, 0x77,

    0x74, 0x31, 0x01, 0x01, 0x09, 0x19, 0x02, 0x02, 0x00, 0x41,

    0x00, 0x0B, 0x00, 0x05, 0x00, 0x00, 0x00, 0x00, 0x00, 0x02,

    0x01, 0x41, 0x00, 0x0B, 0x00, 0x05, 0x00, 0x00, 0x00, 0x00,

    0x00, 0x0A, 0x01, 0x00,

])),

{ imports: {

    import_0_v51: f51,

} });