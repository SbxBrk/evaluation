
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    function f5() {
FuzzerInjectionPoint(5);
        return f5;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    function f6(a7, a8) {
FuzzerInjectionPoint(8);
        return a4;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    function f12() {
FuzzerInjectionPoint(11);
        return "test";
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    function f13(a14, a15, a16) {
FuzzerInjectionPoint(14);
        a15.e = a15;
FuzzerInjectionPoint(15);
        const v17 = a15 ?? a15;
FuzzerInjectionPoint(16);
        function f18(a19, a20, a21) {
FuzzerInjectionPoint(17);
            return a20;
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
        try { f18(-754.3081612821431, Float32Array, C0); } catch (e) {}
FuzzerInjectionPoint(20);
        const v23 = a15 ?? a15;
FuzzerInjectionPoint(21);
        v23.h = v23;
FuzzerInjectionPoint(22);
        v23.a = v23;
FuzzerInjectionPoint(23);
        Float32Array.d = Float32Array;
FuzzerInjectionPoint(24);
        const v24 = a15 ?? a15;
FuzzerInjectionPoint(25);
        const t24 = "test";
FuzzerInjectionPoint(26);
        t24[1073741824] = v24;
FuzzerInjectionPoint(27);
        try { v24.blink(); } catch (e) {}
FuzzerInjectionPoint(28);
        const v26 = a15 ?? a15;
FuzzerInjectionPoint(29);
        try { v26.from(); } catch (e) {}
FuzzerInjectionPoint(30);
        const v28 = new Float32Array(v26);
FuzzerInjectionPoint(31);
        const v29 = v28.constructor;
FuzzerInjectionPoint(32);
        v29.name = v29;
FuzzerInjectionPoint(33);
        const v30 = new v29();
FuzzerInjectionPoint(34);
        v30.findLast(v24);
FuzzerInjectionPoint(35);
        v28.includes();
FuzzerInjectionPoint(36);
        v26 ?? v26;
FuzzerInjectionPoint(37);
        v26?.c;
FuzzerInjectionPoint(38);
        const v36 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x16,

            0x04, 0x60, 0x00, 0x01, 0x6F, 0x60, 0x03, 0x6F, 0x6F, 0x6F,

            0x01, 0x6F, 0x60, 0x00, 0x01, 0x70, 0x60, 0x02, 0x6F, 0x6F,

            0x01, 0x6F, 0x02, 0x72, 0x05, 0x07, 0x69, 0x6D, 0x70, 0x6F,

            0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74,

            0x5F, 0x30, 0x5F, 0x76, 0x31, 0x32, 0x00, 0x00, 0x07, 0x69,

            0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70,

            0x6F, 0x72, 0x74, 0x5F, 0x31, 0x5F, 0x76, 0x31, 0x38, 0x00,

            0x01, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0B,

            0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x32, 0x5F, 0x76,

            0x35, 0x00, 0x02, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74,

            0x73, 0x0B, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x33,

            0x5F, 0x76, 0x36, 0x00, 0x03, 0x07, 0x69, 0x6D, 0x70, 0x6F,

            0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74,

            0x5F, 0x34, 0x5F, 0x76, 0x31, 0x33, 0x00, 0x01, 0x03, 0x01,

            0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x07, 0x01, 0x03, 0x77, 0x74, 0x30,

            0x01, 0x00, 0x09, 0x0D, 0x01, 0x02, 0x00, 0x41, 0x00, 0x0B,

            0x00, 0x05, 0x00, 0x01, 0x02, 0x03, 0x04, 0x0A, 0x01, 0x00,

        ])),

        { imports: {

            import_0_v12: f12,

            import_1_v18: f18,

            import_2_v5: f5,

            import_3_v6: f6,

            import_4_v13: f13,

        } });
FuzzerInjectionPoint(66);
        try { v36(-754.3081612821431, C0, f12, C0, "test"); } catch (e) {}
FuzzerInjectionPoint(67);
        const v38 = v36.exports;
FuzzerInjectionPoint(68);
        v38.e = v38;
FuzzerInjectionPoint(69);
        const v39 = [-4.0,1000000000.0,370.4165869704243,-7.276126710574733,4.0,0.1597316824168873];
FuzzerInjectionPoint(70);
        try { v39.join(C0); } catch (e) {}
FuzzerInjectionPoint(71);
        const v41 = v39.toLocaleString();
FuzzerInjectionPoint(72);
        v24 ?? v24;
FuzzerInjectionPoint(73);
        v26(0, 0, v23).concat(v17);
FuzzerInjectionPoint(74);
        return v41;
FuzzerInjectionPoint(75);
    }
FuzzerInjectionPoint(76);
    f13(f12, f12);
FuzzerInjectionPoint(77);
    %OptimizeFunctionOnNextCall(f13);
FuzzerInjectionPoint(78);
    return f2;
FuzzerInjectionPoint(79);
}
FuzzerInjectionPoint(80);
f2();
FuzzerInjectionPoint(81);
f2();
FuzzerInjectionPoint(82);
f2();