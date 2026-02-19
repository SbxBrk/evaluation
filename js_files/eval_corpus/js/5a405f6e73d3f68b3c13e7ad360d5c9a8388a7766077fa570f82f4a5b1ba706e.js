
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    let v5 = 2.220446049250313e-16;
FuzzerInjectionPoint(3);
    ++v5 % -9521;
FuzzerInjectionPoint(4);
    return f1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v8 = f1(f1, f1);
FuzzerInjectionPoint(7);
f1(v8, v8);
FuzzerInjectionPoint(8);
const v13 = %WasmArray();
FuzzerInjectionPoint(9);
gc({ execution: "sync", type: "major" });
FuzzerInjectionPoint(10);
const v22 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x09,

    0x02, 0x60, 0x01, 0x7E, 0x01, 0x6F, 0x60, 0x00, 0x00, 0x02,

    0x18, 0x01, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73,

    0x0C, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F,

    0x76, 0x31, 0x32, 0x00, 0x00, 0x03, 0x02, 0x01, 0x01, 0x04,

    0x01, 0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06,

    0x01, 0x02, 0x77, 0x30, 0x00, 0x01, 0x09, 0x01, 0x00, 0x0A,

    0x16, 0x01, 0x14, 0x02, 0x01, 0x7E, 0x01, 0x6F, 0x42, 0x81,

    0x80, 0x80, 0x80, 0x04, 0x21, 0x00, 0x20, 0x00, 0x10, 0x00,

    0x21, 0x01, 0x0B,

])),

{ imports: {

    import_0_v12: Symbol,

} });
FuzzerInjectionPoint(25);
class C23 {

    n(a25, a26) {
FuzzerInjectionPoint(27);
        let v27 = new WebAssembly.Global({ value: "f32", mutable: true }, 750353.44);
FuzzerInjectionPoint(28);
        const v28 = super.e;
FuzzerInjectionPoint(29);
        function F29() {
FuzzerInjectionPoint(30);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(31);
            this.f = 536870887;
FuzzerInjectionPoint(32);
            this.d = 536870887;
FuzzerInjectionPoint(33);
        }
FuzzerInjectionPoint(34);
        new F29();
FuzzerInjectionPoint(35);
        v27[3.0] = v28;
FuzzerInjectionPoint(36);
        return a25;
FuzzerInjectionPoint(37);
    }

    static ["trimRight"];

    constructor(a34) {
FuzzerInjectionPoint(40);
        this[this] ??= -4294967295;
FuzzerInjectionPoint(41);
    }

    65536;

    static #o(a36) {
FuzzerInjectionPoint(44);
        for (let v37 = 0; v37 < 32; v37++) {
FuzzerInjectionPoint(45);
            this["p" + v37] = v37;
FuzzerInjectionPoint(46);
        }
FuzzerInjectionPoint(47);
        return this;
FuzzerInjectionPoint(48);
    }

    [3.0];

    static 7 = 3.0;

    b;

    static o(a41) {
FuzzerInjectionPoint(53);
        for (let v42 = 0; v42 < 32; v42++) {
FuzzerInjectionPoint(54);
            C23["p" + v42] = v42;
FuzzerInjectionPoint(55);
        }
FuzzerInjectionPoint(56);
        const v48 = { maxByteLength: 1355010157 };
FuzzerInjectionPoint(57);
        function f50() {
FuzzerInjectionPoint(58);
            const v56 = {

                toString(a52) {
FuzzerInjectionPoint(60);
                    let v51 = this;
FuzzerInjectionPoint(61);
                    const v55 = {

                        valueOf() {
FuzzerInjectionPoint(63);
                            v51 += this;
FuzzerInjectionPoint(64);
                            const v54 = %WasmArray();
FuzzerInjectionPoint(65);
                            return v54;
FuzzerInjectionPoint(66);
                        },

                    };
FuzzerInjectionPoint(68);
                    return v55;
FuzzerInjectionPoint(69);
                },

            };
FuzzerInjectionPoint(71);
            return v56;
FuzzerInjectionPoint(72);
        }
FuzzerInjectionPoint(73);
        const v57 = f50();
FuzzerInjectionPoint(74);
        const v58 = f50();
FuzzerInjectionPoint(75);
        const v59 = f50();
FuzzerInjectionPoint(76);
        function F60(a62, a63) {
FuzzerInjectionPoint(77);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(78);
        }
FuzzerInjectionPoint(79);
        const v64 = new F60(v58, v59);
FuzzerInjectionPoint(80);
        const v65 = [v64];
FuzzerInjectionPoint(81);
        class C68 {

            static #d = -2;

            static get b() {
FuzzerInjectionPoint(84);
            }

        }
FuzzerInjectionPoint(86);
        const v70 = new C68();
FuzzerInjectionPoint(87);
        try { v70.constructor(v57, v70, f50, 780.3924987268579, v65); } catch (e) {}
FuzzerInjectionPoint(88);
        function F72(a74, a75) {
FuzzerInjectionPoint(89);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(90);
            this.__lookupSetter__.bind(v65);
FuzzerInjectionPoint(91);
            ~(a75 >>> a75);
FuzzerInjectionPoint(92);
        }
FuzzerInjectionPoint(93);
        const v80 = new ArrayBuffer(16, v48);
FuzzerInjectionPoint(94);
        new Int8Array(v80);
FuzzerInjectionPoint(95);
        const v84 = !-1.8798893118907856;
FuzzerInjectionPoint(96);
        function f85() {
FuzzerInjectionPoint(97);
            return v84;
FuzzerInjectionPoint(98);
        }
FuzzerInjectionPoint(99);
        f85();
FuzzerInjectionPoint(100);
        return "trimRight";
FuzzerInjectionPoint(101);
    }

}
FuzzerInjectionPoint(103);
const v89 = new C23();
FuzzerInjectionPoint(104);
const v90 = new C23();
FuzzerInjectionPoint(105);
const v91 = new C23();
FuzzerInjectionPoint(106);
const v92 = %WasmStruct();
FuzzerInjectionPoint(107);
const v93 = -4294967295 && v92;
FuzzerInjectionPoint(108);
let v94;
FuzzerInjectionPoint(109);
try { v94 = v92(v90, v89, v92, v91); } catch (e) {}
FuzzerInjectionPoint(110);
const v95 = [-865879.4747004735];
FuzzerInjectionPoint(111);
function f96() {
FuzzerInjectionPoint(112);
    const v97 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(113);
    for (let v98 = 0; v98 < 5; v98++) {
FuzzerInjectionPoint(114);
        v98 << v98;
FuzzerInjectionPoint(115);
        const v100 = v97[v98];
FuzzerInjectionPoint(116);
        v100 >>> v100;
FuzzerInjectionPoint(117);
    }
FuzzerInjectionPoint(118);
    const v104 = {

        ...v95,

        set b(a103) {
FuzzerInjectionPoint(121);
        },

    };
FuzzerInjectionPoint(123);
    v104[0] = v104;
FuzzerInjectionPoint(124);
    return v104;
FuzzerInjectionPoint(125);
}
FuzzerInjectionPoint(126);
f96();
FuzzerInjectionPoint(127);
const t133 = "trimRight";
FuzzerInjectionPoint(128);
v94?.[delete t133[v93]];
FuzzerInjectionPoint(129);
("268435456").repeat(8);