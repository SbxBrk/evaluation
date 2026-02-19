
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int8Array(Int8Array);
FuzzerInjectionPoint(2);
class C2 {

}
FuzzerInjectionPoint(4);
function f4(a5, a6) {
FuzzerInjectionPoint(5);
    function f7() {
FuzzerInjectionPoint(6);
        return a5;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    function f8(a9, a10) {
FuzzerInjectionPoint(9);
        return a10;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    function f14() {
FuzzerInjectionPoint(12);
        return "test";
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    function f15(a16, a17, a18) {
FuzzerInjectionPoint(15);
        a17.e = a17;
FuzzerInjectionPoint(16);
        const v19 = a17 ?? a17;
FuzzerInjectionPoint(17);
        function f20(a21, a22, a23) {
FuzzerInjectionPoint(18);
            a21 / a21;
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        let v25;
FuzzerInjectionPoint(21);
        try { v25 = f20(-754.3081612821431, Float32Array, C2); } catch (e) {}
FuzzerInjectionPoint(22);
        let v26;
FuzzerInjectionPoint(23);
        try { v26 = v25(f8, C2, v1); } catch (e) {}
FuzzerInjectionPoint(24);
        const v27 = a17 ?? a17;
FuzzerInjectionPoint(25);
        v27.arguments;
FuzzerInjectionPoint(26);
        v27.h = v27;
FuzzerInjectionPoint(27);
        v27.a = v27;
FuzzerInjectionPoint(28);
        Float32Array.d = Float32Array;
FuzzerInjectionPoint(29);
        const v29 = a17 ?? a17;
FuzzerInjectionPoint(30);
        const v30 = v29.caller;
FuzzerInjectionPoint(31);
        const t29 = "test";
FuzzerInjectionPoint(32);
        t29[1073741824] = v29;
FuzzerInjectionPoint(33);
        try { v29.blink(f20, v26, v30); } catch (e) {}
FuzzerInjectionPoint(34);
        const v32 = a17 ?? a17;
FuzzerInjectionPoint(35);
        let v33;
FuzzerInjectionPoint(36);
        try { v33 = v32.from(v19, Int8Array); } catch (e) {}
FuzzerInjectionPoint(37);
        const v34 = new Float32Array(v33, a5, v29);
FuzzerInjectionPoint(38);
        const v35 = v34.constructor;
FuzzerInjectionPoint(39);
        v35.name = v35;
FuzzerInjectionPoint(40);
        const v36 = new v35();
FuzzerInjectionPoint(41);
        try { v36.reduceRight(f15); } catch (e) {}
FuzzerInjectionPoint(42);
        v36.findLast(v29);
FuzzerInjectionPoint(43);
        v34.includes();
FuzzerInjectionPoint(44);
        const t41 = v32 ?? v32;
FuzzerInjectionPoint(45);
        new t41();
FuzzerInjectionPoint(46);
        v32?.c;
FuzzerInjectionPoint(47);
        const v44 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x12,

            0x03, 0x60, 0x00, 0x01, 0x6F, 0x60, 0x03, 0x6F, 0x6F, 0x6F,

            0x01, 0x6F, 0x60, 0x02, 0x6F, 0x6F, 0x01, 0x6F, 0x02, 0x72,

            0x05, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C,

            0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F, 0x76,

            0x31, 0x34, 0x00, 0x00, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72,

            0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F,

            0x31, 0x5F, 0x76, 0x32, 0x30, 0x00, 0x01, 0x07, 0x69, 0x6D,

            0x70, 0x6F, 0x72, 0x74, 0x73, 0x0B, 0x69, 0x6D, 0x70, 0x6F,

            0x72, 0x74, 0x5F, 0x32, 0x5F, 0x76, 0x37, 0x00, 0x00, 0x07,

            0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0B, 0x69, 0x6D,

            0x70, 0x6F, 0x72, 0x74, 0x5F, 0x33, 0x5F, 0x76, 0x38, 0x00,

            0x02, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C,

            0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x34, 0x5F, 0x76,

            0x31, 0x35, 0x00, 0x01, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01,

            0x70, 0x00, 0x0A, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07,

            0x07, 0x01, 0x03, 0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x0D,

            0x01, 0x02, 0x00, 0x41, 0x00, 0x0B, 0x00, 0x05, 0x00, 0x01,

            0x02, 0x03, 0x04, 0x0A, 0x01, 0x00,

        ])),

        { imports: {

            import_0_v14: f14,

            import_1_v20: f20,

            import_2_v7: f7,

            import_3_v8: f8,

            import_4_v15: f15,

        } });
FuzzerInjectionPoint(75);
        v44.b = v44;
FuzzerInjectionPoint(76);
        try { v44(-754.3081612821431, C2); } catch (e) {}
FuzzerInjectionPoint(77);
        v44.exports;
FuzzerInjectionPoint(78);
        v32(0, 0, v27).concat(v19).link(f4, f7);
FuzzerInjectionPoint(79);
        return v1;
FuzzerInjectionPoint(80);
    }
FuzzerInjectionPoint(81);
    f15(f14, f14);
FuzzerInjectionPoint(82);
    %OptimizeFunctionOnNextCall(f15);
FuzzerInjectionPoint(83);
    return f4;
FuzzerInjectionPoint(84);
}
FuzzerInjectionPoint(85);
const v51 = f4(C2, -754.3081612821431);
FuzzerInjectionPoint(86);
const t90 = f4(v1, v1);
FuzzerInjectionPoint(87);
t90(f4, v51);