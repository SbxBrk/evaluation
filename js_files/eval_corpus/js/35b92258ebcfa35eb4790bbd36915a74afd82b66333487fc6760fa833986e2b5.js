
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    return a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4, a5, a6, a7) {
FuzzerInjectionPoint(5);
    return a4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f8() {
FuzzerInjectionPoint(8);
    const v10 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

        0x02, 0x60, 0x04, 0x6F, 0x6F, 0x6F, 0x6F, 0x01, 0x6F, 0x60,

        0x01, 0x6F, 0x01, 0x6F, 0x02, 0x2D, 0x02, 0x07, 0x69, 0x6D,

        0x70, 0x6F, 0x72, 0x74, 0x73, 0x0B, 0x69, 0x6D, 0x70, 0x6F,

        0x72, 0x74, 0x5F, 0x30, 0x5F, 0x76, 0x33, 0x00, 0x00, 0x07,

        0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0B, 0x69, 0x6D,

        0x70, 0x6F, 0x72, 0x74, 0x5F, 0x31, 0x5F, 0x76, 0x31, 0x00,

        0x01, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A,

        0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x07, 0x01, 0x03,

        0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x0D, 0x01, 0x02, 0x00,

        0x41, 0x00, 0x0B, 0x00, 0x05, 0x00, 0x01, 0x01, 0x00, 0x01,

        0x0A, 0x01, 0x00,

    ])),

    { imports: {

        import_0_v3: f3,

        import_1_v1: f1,

    } });
FuzzerInjectionPoint(26);
    const v12 = [-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0];
FuzzerInjectionPoint(27);
    const v14 = v12.fill.apply(-2.220446049250313e-16);
FuzzerInjectionPoint(28);
    v14.toLocaleString(f3, f8, v14, v12);
FuzzerInjectionPoint(29);
    (4294967296).toExponential()?.trimRight;
FuzzerInjectionPoint(30);
    function F19(a21, a22, a23, a24) {
FuzzerInjectionPoint(31);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(32);
        this.g = Array;
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
    const v25 = new F19();
FuzzerInjectionPoint(35);
    v25.g.isArray(v25);
FuzzerInjectionPoint(36);
    return v25;
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
f8();
FuzzerInjectionPoint(39);
f8();
FuzzerInjectionPoint(40);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(41);
f8();