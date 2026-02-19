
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
try { v6.toReversed(); } catch (e) {}
FuzzerInjectionPoint(7);
try { v6.with(v4, v4); } catch (e) {}
FuzzerInjectionPoint(8);
try { ("TkozC").blink(); } catch (e) {}
FuzzerInjectionPoint(9);
[v0,"jLj","554697157",v4];
FuzzerInjectionPoint(10);
const v14 = ["jLj"];
FuzzerInjectionPoint(11);
[v6,v14,"d",v14,v14];
FuzzerInjectionPoint(12);
function f16() {
FuzzerInjectionPoint(13);
    for (let v17 = 0; v17 < 5; v17++) {
FuzzerInjectionPoint(14);
        const v18 = !v17;
FuzzerInjectionPoint(15);
        v18 && v18;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    return f16;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v20 = f16();
FuzzerInjectionPoint(20);
const v22 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x09,

    0x02, 0x60, 0x00, 0x01, 0x6F, 0x60, 0x00, 0x01, 0x70, 0x02,

    0x2F, 0x02, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73,

    0x0C, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F,

    0x76, 0x32, 0x30, 0x00, 0x00, 0x07, 0x69, 0x6D, 0x70, 0x6F,

    0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74,

    0x5F, 0x31, 0x5F, 0x76, 0x31, 0x36, 0x00, 0x01, 0x03, 0x01,

    0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x07, 0x01, 0x03, 0x77, 0x74, 0x30,

    0x01, 0x00, 0x09, 0x0D, 0x01, 0x02, 0x00, 0x41, 0x00, 0x0B,

    0x00, 0x05, 0x00, 0x00, 0x01, 0x01, 0x01, 0x0A, 0x01, 0x00,

])),

{ imports: {

    import_0_v20: v20,

    import_1_v16: f16,

} });
FuzzerInjectionPoint(37);
const v23 = v22?.constructor;
FuzzerInjectionPoint(38);
try { new v23("TkozC"); } catch (e) {}
FuzzerInjectionPoint(39);
v22.exports;
FuzzerInjectionPoint(40);
v20.g = v20;
FuzzerInjectionPoint(41);
try { ("554697157").toUpperCase(); } catch (e) {}
FuzzerInjectionPoint(42);
const v34 = gc({ type: "major" });
FuzzerInjectionPoint(43);
v34 ?? v34;
FuzzerInjectionPoint(44);
let v36 = -"object";
FuzzerInjectionPoint(45);
Math.asin(-2.220446049250313e-16);
FuzzerInjectionPoint(46);
const v38 = ~1073741824;
FuzzerInjectionPoint(47);
-2.220446049250313e-16 >> v38;
FuzzerInjectionPoint(48);
v38 >> "object";
FuzzerInjectionPoint(49);
-2.220446049250313e-16 & v38;
FuzzerInjectionPoint(50);
v36++;
FuzzerInjectionPoint(51);
try { v20(); } catch (e) {}
FuzzerInjectionPoint(52);
const v44 = f16();
FuzzerInjectionPoint(53);
try { v44(); } catch (e) {}
FuzzerInjectionPoint(54);
v44.e = v44;
FuzzerInjectionPoint(55);
%OptimizeMaglevOnNextCall(f16);
FuzzerInjectionPoint(56);
const v46 = f16();
FuzzerInjectionPoint(57);
v46.e = v46;