
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    ["then"];

    static #h = 5;

    constructor(a5, a6) {
FuzzerInjectionPoint(5);
        a6 **= -822.1405202450236;
FuzzerInjectionPoint(6);
        this.__proto__;
FuzzerInjectionPoint(7);
    }

    static ["then"] = -822.1405202450236;

}
FuzzerInjectionPoint(10);
const v11 = new C3(C3, C3);
FuzzerInjectionPoint(11);
const v12 = new C3(C3, C3);
FuzzerInjectionPoint(12);
const v13 = new C3("then", v11);
FuzzerInjectionPoint(13);
function f14(a15, a16, a17) {
FuzzerInjectionPoint(14);
    const v25 = {

        valueOf(a19, a20) {
FuzzerInjectionPoint(16);
            a19[this];
FuzzerInjectionPoint(17);
            new Proxy(a19, {});
FuzzerInjectionPoint(18);
            return v11;
FuzzerInjectionPoint(19);
        },

        [v12]: v13,

        85: "then",

    };
FuzzerInjectionPoint(23);
    return v25;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f14(v12, C3, v12);
FuzzerInjectionPoint(26);
f14(v12, f14(v13, v11, "then"), "then");
FuzzerInjectionPoint(27);
const v29 = [];
FuzzerInjectionPoint(28);
const v33 = [-1,-1959154122,64];
FuzzerInjectionPoint(29);
v33[2] = v33;
FuzzerInjectionPoint(30);
[8,1073741824,-8,2,-536870912,9,-461700602,-965606463,512,1025013621];
FuzzerInjectionPoint(31);
const v35 = [-1622238790,-9223372036854775807,3,-4294967295,10,791255724,1073741825,4096,-268435456,-1456071542];
FuzzerInjectionPoint(32);
try { v35.with(v33, v33); } catch (e) {}
FuzzerInjectionPoint(33);
[v29,"jLj","554697157",v33];
FuzzerInjectionPoint(34);
const v41 = ["jLj"];
FuzzerInjectionPoint(35);
[v35,v41,"d",v41,v41];
FuzzerInjectionPoint(36);
function f43() {
FuzzerInjectionPoint(37);
    for (let v44 = 0; v44 < 5; v44++) {
FuzzerInjectionPoint(38);
        const v45 = !v44;
FuzzerInjectionPoint(39);
        const v46 = [-350930322,142083992,18617,-4294967297,-1155902319];
FuzzerInjectionPoint(40);
        v46["indexOf"](v46, "indexOf");
FuzzerInjectionPoint(41);
        v45 && v45;
FuzzerInjectionPoint(42);
    }
FuzzerInjectionPoint(43);
    const v51 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x06, 0x01,

        0x05, 0x07, 0x8B, 0xCB, 0x08, 0x06, 0x01, 0x00, 0x07, 0x01,

        0x00, 0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

    ])));
FuzzerInjectionPoint(49);
    v51.exports;
FuzzerInjectionPoint(50);
    return f43;
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
const v54 = f43();
FuzzerInjectionPoint(53);
const v55 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(59);
v55.exports;
FuzzerInjectionPoint(60);
for (let v59 = 0; v59 < 32; v59++) {
FuzzerInjectionPoint(61);
    v12["p" + v59] = v59;
FuzzerInjectionPoint(62);
}
FuzzerInjectionPoint(63);
new v54();
FuzzerInjectionPoint(64);
try { ("554697157").toUpperCase(); } catch (e) {}
FuzzerInjectionPoint(65);
gc({ execution: "sync", type: "major" });
FuzzerInjectionPoint(66);
let v70 = -"object";
FuzzerInjectionPoint(67);
Math.asin(-2.220446049250313e-16);
FuzzerInjectionPoint(68);
const v72 = ~1073741824;
FuzzerInjectionPoint(69);
-2.220446049250313e-16 >> v72;
FuzzerInjectionPoint(70);
v72 >> "object";
FuzzerInjectionPoint(71);
-2.220446049250313e-16 & v72;
FuzzerInjectionPoint(72);
v70++;
FuzzerInjectionPoint(73);
try { v54(); } catch (e) {}
FuzzerInjectionPoint(74);
const v78 = f43();
FuzzerInjectionPoint(75);
v78.e = v78;
FuzzerInjectionPoint(76);
%OptimizeMaglevOnNextCall(f43);
FuzzerInjectionPoint(77);
const v79 = f43();
FuzzerInjectionPoint(78);
v79.e = v79;