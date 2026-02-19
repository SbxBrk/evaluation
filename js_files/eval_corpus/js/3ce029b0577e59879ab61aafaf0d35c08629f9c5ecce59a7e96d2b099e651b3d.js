
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
[1925497043,1640172158,-4294967297,268435456,4294967297];
FuzzerInjectionPoint(4);
[-411024466,9007199254740992,9007199254740991];
FuzzerInjectionPoint(5);
[268435440];
FuzzerInjectionPoint(6);
function f13() {
FuzzerInjectionPoint(7);
    return "bigint";
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
class C18 {

    static {
FuzzerInjectionPoint(11);
        Object.defineProperty(this, "f", { writable: true, value: this });
FuzzerInjectionPoint(12);
        try { this(this, this); } catch (e) {}
FuzzerInjectionPoint(13);
        let v22;
FuzzerInjectionPoint(14);
        try {
FuzzerInjectionPoint(15);
        const t0 = "a";
FuzzerInjectionPoint(16);
        v22 = t0(false, -2.0, -2.0, "a");
FuzzerInjectionPoint(17);
        } catch (e) {}
FuzzerInjectionPoint(18);
        v22 ?? v22;
FuzzerInjectionPoint(19);
        super.f = this;
FuzzerInjectionPoint(20);
    }

    set e(a25) {
FuzzerInjectionPoint(22);
        Object.defineProperty(this, "h", { configurable: true, value: "a" });
FuzzerInjectionPoint(23);
        WeakSet("-53153");
FuzzerInjectionPoint(24);
        split("a", WeakSet(ArrayBuffer, "a", "a", ArrayBuffer));
FuzzerInjectionPoint(25);
    }

}
FuzzerInjectionPoint(27);
const v32 = new C18();
FuzzerInjectionPoint(28);
function F34(a36, a37) {
FuzzerInjectionPoint(29);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
const v38 = new F34("P", "-53153");
FuzzerInjectionPoint(32);
const v39 = new F34("cuJD", "P");
FuzzerInjectionPoint(33);
const v40 = new F34("P", "cuJD");
FuzzerInjectionPoint(34);
function F44(a46, a47) {
FuzzerInjectionPoint(35);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
F44.p4 = "-53153";
FuzzerInjectionPoint(38);
class C48 extends F44 {

}
FuzzerInjectionPoint(40);
function f49() {
FuzzerInjectionPoint(41);
    return v32;
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
function f50(a51) {
FuzzerInjectionPoint(44);
    new Float32Array(58);
FuzzerInjectionPoint(45);
    const v57 = new Uint32Array(3127);
FuzzerInjectionPoint(46);
    function f58() {
FuzzerInjectionPoint(47);
        return v57;
FuzzerInjectionPoint(48);
    }
FuzzerInjectionPoint(49);
    f58();
FuzzerInjectionPoint(50);
    %OptimizeMaglevOnNextCall(f58);
FuzzerInjectionPoint(51);
    return a51;
FuzzerInjectionPoint(52);
}
FuzzerInjectionPoint(53);
Object.defineProperty(C48, "p2", { configurable: true, enumerable: true, get: f49, set: f50 });
FuzzerInjectionPoint(54);
for (let v60 = 0; v60 < 5; v60++) {
FuzzerInjectionPoint(55);
    C48["p" + v60] = v60;
FuzzerInjectionPoint(56);
}
FuzzerInjectionPoint(57);
function f63(a64, a65, a66, a67) {
FuzzerInjectionPoint(58);
    for (let v68 = 0; v68 < 32; v68++) {
FuzzerInjectionPoint(59);
        [v68,,a66,...a64] = "g";
FuzzerInjectionPoint(60);
        const v69 = {

            defineProperty: f63,

            deleteProperty: f49,

            get: f0,

            getOwnPropertyDescriptor: f49,

            has: f13,

            isExtensible: f63,

            ownKeys: f0,

            set: f63,

        };
FuzzerInjectionPoint(70);
        new Proxy(v39, v69);
FuzzerInjectionPoint(71);
        a67["p" + v68] = v68;
FuzzerInjectionPoint(72);
    }
FuzzerInjectionPoint(73);
    const v78 = {

        o(a75, a76) {
FuzzerInjectionPoint(75);
            return super.valueOf();
FuzzerInjectionPoint(76);
        },

    };
FuzzerInjectionPoint(78);
    return v78;
FuzzerInjectionPoint(79);
}
FuzzerInjectionPoint(80);
f63.toString = f49;
FuzzerInjectionPoint(81);
const v79 = f63(v38, v40, "wufeV", v40);
FuzzerInjectionPoint(82);
function f80(a81, a82) {
FuzzerInjectionPoint(83);
    function f83(a84, a85, a86) {
FuzzerInjectionPoint(84);
        function F88(a90, a91, a92, a93) {
FuzzerInjectionPoint(85);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(86);
            a91.concat(4096);
FuzzerInjectionPoint(87);
        }
FuzzerInjectionPoint(88);
        class C98 {

            static #a = "symbol";

            static 6;

            ["symbol"] = 2.4749643264609624e+307;

            h;

            static {
FuzzerInjectionPoint(94);
                %VerifyType(this);
FuzzerInjectionPoint(95);
                let f = -146.7273171781029;
FuzzerInjectionPoint(96);
                const v102 = super[f];
FuzzerInjectionPoint(97);
                try { v102(this, v102, this, v102); } catch (e) {}
FuzzerInjectionPoint(98);
            }

            static #d = "symbol";

            4294967296;

            #e;

            static #f = -146.7273171781029;

        }
FuzzerInjectionPoint(104);
        new C98();
FuzzerInjectionPoint(105);
        return f83;
FuzzerInjectionPoint(106);
    }
FuzzerInjectionPoint(107);
    return f83;
FuzzerInjectionPoint(108);
}
FuzzerInjectionPoint(109);
v79.valueOf = f80;
FuzzerInjectionPoint(110);
f63(v40, v38, "-53153", v39);
FuzzerInjectionPoint(111);
f63(v39, v38, "-53153", v38);
FuzzerInjectionPoint(112);
class C107 extends F34 {

    static {
FuzzerInjectionPoint(114);
    }

    [-2.0];

    static n(a110, a111) {
FuzzerInjectionPoint(117);
    }

    b;

    static c;

    static #g;

    constructor(a113, a114, a115, a116) {
FuzzerInjectionPoint(122);
        super();
FuzzerInjectionPoint(123);
        Date(536870888);
FuzzerInjectionPoint(124);
        Object.defineProperty(Array(1, 536870888, f63), Symbol.toPrimitive, { enumerable: true, value: Array });
FuzzerInjectionPoint(125);
        -0.0 || v79;
FuzzerInjectionPoint(126);
        Math.abs();
FuzzerInjectionPoint(127);
    }

}
FuzzerInjectionPoint(129);
new C107("-53153", "wufeV", "next", "next");
FuzzerInjectionPoint(130);
new C107("-53153", "P", "next", "cuJD");
FuzzerInjectionPoint(131);
new C107("b", "wufeV", "b", "-53153");
FuzzerInjectionPoint(132);
[-2147483649,341926594,5];
FuzzerInjectionPoint(133);
[-2,-35837,12198,-632419548,1481344592,1073741824,1000,8,-36503,-1];
FuzzerInjectionPoint(134);
const v134 = [65537,5115,2147483647,64,-256,-9223372036854775807,-268435456,0];
FuzzerInjectionPoint(135);
("boolean").length;
FuzzerInjectionPoint(136);
new SharedArrayBuffer("1073741825");
FuzzerInjectionPoint(137);
const v141 = [536870912,1979792005,-1024];
FuzzerInjectionPoint(138);
const v142 = [43680,-536870912,4294967297,9332,9223372036854775807,-9223372036854775808,-9,43727,1175231882];
FuzzerInjectionPoint(139);
const v143 = [-58284,14,-1073741824,7947,-1,255];
FuzzerInjectionPoint(140);
class C144 {

    2981 = v142;

    static #o(a146, a147, a148, a149) {
FuzzerInjectionPoint(143);
        for (let v150 = 0; v150 < 5; v150++) {
FuzzerInjectionPoint(144);
            536870887 !== 536870887;
FuzzerInjectionPoint(145);
            let v154 = new WebAssembly.Tag({parameters: ["f32", "i32"]});
FuzzerInjectionPoint(146);
            v154.valueOf = 4294967297;
FuzzerInjectionPoint(147);
            v141[v150] = v150;
FuzzerInjectionPoint(148);
        }
FuzzerInjectionPoint(149);
        return v134;
FuzzerInjectionPoint(150);
    }

    9 = 4294967295n;

    static 9 = v143;

    static 6 = v134;

}
FuzzerInjectionPoint(155);
const v155 = new C144();
FuzzerInjectionPoint(156);
new C144();
FuzzerInjectionPoint(157);
const v157 = new C144();
FuzzerInjectionPoint(158);
const v158 = %WasmArray();
FuzzerInjectionPoint(159);
let v159 = 0;
FuzzerInjectionPoint(160);
const v162 = new Int8Array([52039,554392456]);
FuzzerInjectionPoint(161);
function f163() {
FuzzerInjectionPoint(162);
    return v162;
FuzzerInjectionPoint(163);
}
FuzzerInjectionPoint(164);
try { f163(); } catch (e) {}
FuzzerInjectionPoint(165);
const v166 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x05,

    0x01, 0x60, 0x00, 0x01, 0x6F, 0x02, 0x2F, 0x02, 0x07, 0x69,

    0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0B, 0x69, 0x6D, 0x70,

    0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F, 0x76, 0x30, 0x00, 0x00,

    0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0D, 0x69,

    0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x31, 0x5F, 0x76, 0x31,

    0x36, 0x33, 0x00, 0x00, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01,

    0x70, 0x00, 0x0A, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07,

    0x07, 0x01, 0x03, 0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x0D,

    0x01, 0x02, 0x00, 0x41, 0x00, 0x0B, 0x00, 0x05, 0x00, 0x00,

    0x01, 0x01, 0x00, 0x0A, 0x01, 0x00,

])),

{ imports: {

    import_0_v0: f0,

    import_1_v163: f163,

} });
FuzzerInjectionPoint(182);
while (v159 < 9) {
FuzzerInjectionPoint(183);
    let v169;
FuzzerInjectionPoint(184);
    try { v169 = v143.toSpliced(v155, ...v142, ...4294967295n); } catch (e) {}
FuzzerInjectionPoint(185);
    function F170(a172, a173, a174) {
FuzzerInjectionPoint(186);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(187);
    }
FuzzerInjectionPoint(188);
    new F170(v157, v169);
FuzzerInjectionPoint(189);
    v159++;
FuzzerInjectionPoint(190);
}