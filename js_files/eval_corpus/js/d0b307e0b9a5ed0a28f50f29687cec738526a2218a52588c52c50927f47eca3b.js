
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
class C4 {

    get h() {
FuzzerInjectionPoint(5);
        this.__proto__ = this;
FuzzerInjectionPoint(6);
        !this;
FuzzerInjectionPoint(7);
        return this;
FuzzerInjectionPoint(8);
    }

    [2.341494867045885];

    static 3;

    static h;

    5;

    a;

}
FuzzerInjectionPoint(15);
try { new C4(); } catch (e) {}
FuzzerInjectionPoint(16);
let v8;
FuzzerInjectionPoint(17);
try { v8 = new C4(); } catch (e) {}
FuzzerInjectionPoint(18);
const v9 = new C4();
FuzzerInjectionPoint(19);
v9[5];
FuzzerInjectionPoint(20);
let v11 = 0;
FuzzerInjectionPoint(21);
while (v11 < 8) {
FuzzerInjectionPoint(22);
    gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(23);
    v11++;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
const v20 = new C4();
FuzzerInjectionPoint(26);
new C4();
FuzzerInjectionPoint(27);
-512;
FuzzerInjectionPoint(28);
const v25 = new BigUint64Array(512);
FuzzerInjectionPoint(29);
let v26;
FuzzerInjectionPoint(30);
try { v26 = v25.entries(); } catch (e) {}
FuzzerInjectionPoint(31);
try { v26.reduce(v20); } catch (e) {}
FuzzerInjectionPoint(32);
new Int8Array(0);
FuzzerInjectionPoint(33);
const v33 = new Int8Array(129);
FuzzerInjectionPoint(34);
const v34 = v33?.constructor;
FuzzerInjectionPoint(35);
try { new v34(v33, 0, 0); } catch (e) {}
FuzzerInjectionPoint(36);
class C36 {

}
FuzzerInjectionPoint(38);
gc.b = gc;
FuzzerInjectionPoint(39);
const v38 = gc();
FuzzerInjectionPoint(40);
v38 ?? v38;
FuzzerInjectionPoint(41);
function f41() {
FuzzerInjectionPoint(42);
    function f42(a43) {
FuzzerInjectionPoint(43);
        a43 ?? a43;
FuzzerInjectionPoint(44);
        a43 ?? a43;
FuzzerInjectionPoint(45);
        const v48 = {

            set b(a47) {
FuzzerInjectionPoint(47);
                Uint8ClampedArray.c = a43;
FuzzerInjectionPoint(48);
            },

        };
FuzzerInjectionPoint(50);
        const v49 = v48?.__defineGetter__;
FuzzerInjectionPoint(51);
        try { new v49(512, 512); } catch (e) {}
FuzzerInjectionPoint(52);
        return v48;
FuzzerInjectionPoint(53);
    }
FuzzerInjectionPoint(54);
    try { f42(Int8Array); } catch (e) {}
FuzzerInjectionPoint(55);
    try { new f42(f42); } catch (e) {}
FuzzerInjectionPoint(56);
    const v53 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(62);
    const v54 = v53?.constructor;
FuzzerInjectionPoint(63);
    let v55;
FuzzerInjectionPoint(64);
    try { v55 = new v54(2.341494867045885); } catch (e) {}
FuzzerInjectionPoint(65);
    v55 ?? v55;
FuzzerInjectionPoint(66);
    const v57 = v53.exports;
FuzzerInjectionPoint(67);
    v57.e = v57;
FuzzerInjectionPoint(68);
    f42();
FuzzerInjectionPoint(69);
    return Uint8ClampedArray;
FuzzerInjectionPoint(70);
}
FuzzerInjectionPoint(71);
const v59 = f41();
FuzzerInjectionPoint(72);
try { v59.from(2.341494867045885); } catch (e) {}
FuzzerInjectionPoint(73);
f41();
FuzzerInjectionPoint(74);
const v63 = new Float64Array(v38);
FuzzerInjectionPoint(75);
try { v63.reduceRight(v8); } catch (e) {}
FuzzerInjectionPoint(76);
%OptimizeMaglevOnNextCall(f41);
FuzzerInjectionPoint(77);
const v65 = f41();
FuzzerInjectionPoint(78);
let v66;
FuzzerInjectionPoint(79);
try { v66 = new v65(f41, f41, Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(80);
try { v66.reduceRight(359.477608864657); } catch (e) {}