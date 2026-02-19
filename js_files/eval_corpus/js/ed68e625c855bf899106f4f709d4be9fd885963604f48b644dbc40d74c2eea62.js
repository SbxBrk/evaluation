
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(3);
        const v4 = v3++;
FuzzerInjectionPoint(4);
        const v6 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x0D, 0x01, 0x7C, 0x01, 0x44, 0x00, 0x00, 0x00, 0x00,

            0x00, 0x00, 0x10, 0x40, 0x0B, 0x07, 0x07, 0x01, 0x03, 0x77,

            0x67, 0x30, 0x03, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

        ])));
FuzzerInjectionPoint(11);
        const v7 = v6.constructor;
FuzzerInjectionPoint(12);
        try { v7(2220); } catch (e) {}
FuzzerInjectionPoint(13);
        const v9 = v6.exports;
FuzzerInjectionPoint(14);
        v9.wg0 = v9;
FuzzerInjectionPoint(15);
        const v10 = v9.wg0;
FuzzerInjectionPoint(16);
        try { v10.valueOf(v7, v10, 2220, v4, v4); } catch (e) {}
FuzzerInjectionPoint(17);
        const v12 = v3 - v3;
FuzzerInjectionPoint(18);
        const v14 = v3 != (v12 << v12);
FuzzerInjectionPoint(19);
        v14 || v14;
FuzzerInjectionPoint(20);
        const v17 = ("5vs9K")?.split;
FuzzerInjectionPoint(21);
        try { new v17(f2, 58386); } catch (e) {}
FuzzerInjectionPoint(22);
        let v19;
FuzzerInjectionPoint(23);
        try { v19 = ("5vs9K").link(58386); } catch (e) {}
FuzzerInjectionPoint(24);
        v19[5];
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    return 58386;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f2();
FuzzerInjectionPoint(29);
f2();
FuzzerInjectionPoint(30);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(31);
f2();