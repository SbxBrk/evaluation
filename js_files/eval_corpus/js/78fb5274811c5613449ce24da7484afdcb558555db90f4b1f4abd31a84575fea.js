
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v4 = [-1,-1959154122,64];
FuzzerInjectionPoint(3);
v4[2] = v4;
FuzzerInjectionPoint(4);
[8,1073741824,-8,2,-536870912,9,-461700602,-965606463,512,1025013621];
FuzzerInjectionPoint(5);
const v6 = [-1622238790,-9223372036854775807,3,-4294967295,10,791255724,1073741825,4096,-268435456,-1456071542];
FuzzerInjectionPoint(6);
try { v6.with(v4, v4); } catch (e) {}
FuzzerInjectionPoint(7);
[v0,"jLj","554697157",v4];
FuzzerInjectionPoint(8);
const v12 = ["jLj"];
FuzzerInjectionPoint(9);
[v6,v12,"d",v12,v12];
FuzzerInjectionPoint(10);
function f14() {
FuzzerInjectionPoint(11);
    for (let v15 = 0; v15 < 5; v15++) {
FuzzerInjectionPoint(12);
        const v16 = !v15;
FuzzerInjectionPoint(13);
        v16 && v16;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return f14;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v18 = f14();
FuzzerInjectionPoint(18);
const v20 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x09,

    0x02, 0x60, 0x00, 0x01, 0x6F, 0x60, 0x00, 0x01, 0x70, 0x02,

    0x2F, 0x02, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73,

    0x0C, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F,

    0x76, 0x31, 0x38, 0x00, 0x00, 0x07, 0x69, 0x6D, 0x70, 0x6F,

    0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74,

    0x5F, 0x31, 0x5F, 0x76, 0x31, 0x34, 0x00, 0x01, 0x03, 0x01,

    0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x07, 0x01, 0x03, 0x77, 0x74, 0x30,

    0x01, 0x00, 0x09, 0x0D, 0x01, 0x02, 0x00, 0x41, 0x00, 0x0B,

    0x00, 0x05, 0x00, 0x00, 0x01, 0x01, 0x01, 0x0A, 0x01, 0x00,

])),

{ imports: {

    import_0_v18: v18,

    import_1_v14: f14,

} });
FuzzerInjectionPoint(35);
v20.exports;
FuzzerInjectionPoint(36);
new v18();
FuzzerInjectionPoint(37);
try { ("554697157").toUpperCase(); } catch (e) {}
FuzzerInjectionPoint(38);
gc({ execution: "sync", type: "major" });
FuzzerInjectionPoint(39);
let v32 = -"object";
FuzzerInjectionPoint(40);
Math.asin(-2.220446049250313e-16);
FuzzerInjectionPoint(41);
const v34 = ~1073741824;
FuzzerInjectionPoint(42);
-2.220446049250313e-16 >> v34;
FuzzerInjectionPoint(43);
v34 >> "object";
FuzzerInjectionPoint(44);
-2.220446049250313e-16 & v34;
FuzzerInjectionPoint(45);
v32++;
FuzzerInjectionPoint(46);
try { v18(); } catch (e) {}
FuzzerInjectionPoint(47);
const v40 = f14();
FuzzerInjectionPoint(48);
v40.e = v40;
FuzzerInjectionPoint(49);
%OptimizeMaglevOnNextCall(f14);
FuzzerInjectionPoint(50);
const v41 = f14();
FuzzerInjectionPoint(51);
v41.e = v41;