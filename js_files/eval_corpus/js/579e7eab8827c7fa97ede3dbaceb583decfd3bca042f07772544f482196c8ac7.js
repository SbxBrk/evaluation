
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x05,

        0x01, 0x60, 0x00, 0x01, 0x6F, 0x02, 0x17, 0x01, 0x07, 0x69,

        0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0B, 0x69, 0x6D, 0x70,

        0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F, 0x76, 0x30, 0x00, 0x00,

        0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A, 0x05,

        0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x07, 0x01, 0x03, 0x77,

        0x74, 0x30, 0x01, 0x00, 0x09, 0x0D, 0x01, 0x02, 0x00, 0x41,

        0x00, 0x0B, 0x00, 0x05, 0x00, 0x00, 0x00, 0x00, 0x00, 0x0A,

        0x01, 0x00,

    ])),

    { imports: {

        import_0_v0: f0,

    } });
FuzzerInjectionPoint(16);
    return v2.exports.wt0;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
function f5() {
FuzzerInjectionPoint(19);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(20);
        const v7 = -v6;
FuzzerInjectionPoint(21);
        const v10 = Array(122);
FuzzerInjectionPoint(22);
        const v11 = [-1000000000000.0,2.0,-1e-15,-5.0050640670918645];
FuzzerInjectionPoint(23);
        const v12 = [3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592];
FuzzerInjectionPoint(24);
        const v13 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(25);
        function f14(a15, a16) {
FuzzerInjectionPoint(26);
            const v17 = { 3: v12, [v10]: v11, ...v13 };
FuzzerInjectionPoint(27);
        }
FuzzerInjectionPoint(28);
        [Float64Array];
FuzzerInjectionPoint(29);
        try { JSON.rawJSON(); } catch (e) {}
FuzzerInjectionPoint(30);
        f14(v13);
FuzzerInjectionPoint(31);
        f0();
FuzzerInjectionPoint(32);
        v7 % v7;
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
    return f5;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
const t40 = f5();
FuzzerInjectionPoint(37);
const v26 = t40();
FuzzerInjectionPoint(38);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(39);
v26();