
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [];
FuzzerInjectionPoint(2);
const v7 = [-1,-1959154122,64];
FuzzerInjectionPoint(3);
v7[2] = v7;
FuzzerInjectionPoint(4);
[8,1073741824,-8,2,-536870912,9,-461700602,-965606463,512,1025013621];
FuzzerInjectionPoint(5);
const v9 = [-1622238790,-9223372036854775807,3,-4294967295,10,791255724,1073741825,4096,-268435456,-1456071542];
FuzzerInjectionPoint(6);
try { v9.with(v7, v7); } catch (e) {}
FuzzerInjectionPoint(7);
[v3,"jLj","554697157",v7];
FuzzerInjectionPoint(8);
[v9,"jLj","d","jLj","jLj"];
FuzzerInjectionPoint(9);
function f14() {
FuzzerInjectionPoint(10);
    for (let v15 = 0; v15 < 5; v15++) {
FuzzerInjectionPoint(11);
        const v16 = !v15;
FuzzerInjectionPoint(12);
        v16 && v16;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return f14;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v19 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x05,

    0x01, 0x60, 0x00, 0x01, 0x70, 0x02, 0x18, 0x01, 0x07, 0x69,

    0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70,

    0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F, 0x76, 0x31, 0x34, 0x00,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A,

    0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x07, 0x01, 0x03,

    0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x0D, 0x01, 0x02, 0x00,

    0x41, 0x00, 0x0B, 0x00, 0x05, 0x00, 0x00, 0x00, 0x00, 0x00,

    0x0A, 0x01, 0x00,

])),

{ imports: {

    import_0_v14: f14,

} });
FuzzerInjectionPoint(30);
v19.exports;
FuzzerInjectionPoint(31);
new f14();
FuzzerInjectionPoint(32);
try { ("554697157").toUpperCase(); } catch (e) {}
FuzzerInjectionPoint(33);
const v29 = { execution: "sync", type: "major" };
FuzzerInjectionPoint(34);
let v30 = -"object";
FuzzerInjectionPoint(35);
Math.asin(-2.220446049250313e-16);
FuzzerInjectionPoint(36);
~1073741824 >> "object";
FuzzerInjectionPoint(37);
v30++;
FuzzerInjectionPoint(38);
const v35 = f14();
FuzzerInjectionPoint(39);
v35.e = v35;
FuzzerInjectionPoint(40);
f14();
FuzzerInjectionPoint(41);
class C37 {

    static valueOf(a39) {
FuzzerInjectionPoint(43);
    }

}
FuzzerInjectionPoint(45);
class C40 {

    #m(a42, a43, a44, a45) {
FuzzerInjectionPoint(47);
        const v47 = Symbol.dispose;
FuzzerInjectionPoint(48);
        const v49 = {

            [v47]() {
FuzzerInjectionPoint(50);
            },

        };
FuzzerInjectionPoint(52);
    }

}
FuzzerInjectionPoint(54);
new C40();
FuzzerInjectionPoint(55);
class C53 extends Uint8Array.bind(Uint8Array, Uint8Array) {

}