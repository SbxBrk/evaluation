
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.a = a6;
FuzzerInjectionPoint(4);
    this.a = a6;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = new F3("compile", "compile");
FuzzerInjectionPoint(7);
new F3(v7, "compile");
FuzzerInjectionPoint(8);
new F3(F3, "valueOf");
FuzzerInjectionPoint(9);
new Int32Array(152);
FuzzerInjectionPoint(10);
Uint8Array.h = 152;
FuzzerInjectionPoint(11);
new Uint8Array(4096);
FuzzerInjectionPoint(12);
new Uint32Array(4096);
FuzzerInjectionPoint(13);
function f19(a20, a21, a22) {
FuzzerInjectionPoint(14);
    return f19;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v23 = [2,5,-13,1,13,-4294967295,268435440,4294967297];
FuzzerInjectionPoint(17);
for (let v24 = 0; v24 < 5; v24++) {
FuzzerInjectionPoint(18);
    v23.__proto__ = v24.__proto__;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
-256n << -256n;
FuzzerInjectionPoint(21);
Uint8Array.h = Uint8Array;
FuzzerInjectionPoint(22);
new Uint8Array(9);
FuzzerInjectionPoint(23);
new Uint8Array(2135);
FuzzerInjectionPoint(24);
new Float64Array(1);
FuzzerInjectionPoint(25);
class C42 {

    constructor(a44, a45) {
FuzzerInjectionPoint(27);
        super.e *= ({ __proto__: this })[268435440n];
FuzzerInjectionPoint(28);
    }

}
FuzzerInjectionPoint(30);
const v48 = /abc?/musg;
FuzzerInjectionPoint(31);
const v49 = /W/dsgi;
FuzzerInjectionPoint(32);
const v50 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(33);
v50.b = "compile";
FuzzerInjectionPoint(34);
Object.defineProperty(v50, "slice", { writable: true, value: "valueOf" });
FuzzerInjectionPoint(35);
v50.b = v50;
FuzzerInjectionPoint(36);
v50.slice = v50;
FuzzerInjectionPoint(37);
function f51(a52, a53) {
FuzzerInjectionPoint(38);
    v50.flags;
FuzzerInjectionPoint(39);
    a53.flags;
FuzzerInjectionPoint(40);
    a52.dotAll = a52;
FuzzerInjectionPoint(41);
    const v64 = {

        105: a52,

        ...a53,

        __proto__: v49,

        p(a57) {
FuzzerInjectionPoint(46);
            super.d ||= a57;
FuzzerInjectionPoint(47);
            function f58(a59, a60, a61) {
FuzzerInjectionPoint(48);
                return {};
FuzzerInjectionPoint(49);
            }
FuzzerInjectionPoint(50);
            return a52;
FuzzerInjectionPoint(51);
        },

    };
FuzzerInjectionPoint(53);
    v64[105];
FuzzerInjectionPoint(54);
    function F66(a68, a69, a70) {
FuzzerInjectionPoint(55);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(56);
        a69.flags = F66;
FuzzerInjectionPoint(57);
        const v71 = /SnLa.Aa(?!bbb|bb)c*/dvgiy;
FuzzerInjectionPoint(58);
        function f73() {
FuzzerInjectionPoint(59);
            function f75() {
FuzzerInjectionPoint(60);
                return f75;
FuzzerInjectionPoint(61);
            }
FuzzerInjectionPoint(62);
            [f75];
FuzzerInjectionPoint(63);
            new Uint32Array();
FuzzerInjectionPoint(64);
            -163530867 - v71;
FuzzerInjectionPoint(65);
        }
FuzzerInjectionPoint(66);
        a70 ?? a70;
FuzzerInjectionPoint(67);
        const v81 = a69.dotAll;
FuzzerInjectionPoint(68);
        class C82 {

        }
FuzzerInjectionPoint(70);
        function f83(a84, a85, a86, a87) {
FuzzerInjectionPoint(71);
            const v88 = { f: v23 };
FuzzerInjectionPoint(72);
            return a87;
FuzzerInjectionPoint(73);
        }
FuzzerInjectionPoint(74);
        f83(C82, v23, f83, v23);
FuzzerInjectionPoint(75);
        class C90 extends f83 {

            static {
FuzzerInjectionPoint(77);
            }

        }
FuzzerInjectionPoint(79);
        v81 && v81;
FuzzerInjectionPoint(80);
        this.f = a68;
FuzzerInjectionPoint(81);
    }
FuzzerInjectionPoint(82);
    new F66(v49, v49);
FuzzerInjectionPoint(83);
    const v94 = new F66(v48, a53, v48);
FuzzerInjectionPoint(84);
    v94.c = v94;
FuzzerInjectionPoint(85);
    v94.c = v94;
FuzzerInjectionPoint(86);
    v94.f;
FuzzerInjectionPoint(87);
}
FuzzerInjectionPoint(88);
Object.defineProperty(f51, "dotAll", { writable: true, enumerable: true, value: 1 });
FuzzerInjectionPoint(89);
const v96 = f51(v49, v49);
FuzzerInjectionPoint(90);
v96 ?? v96;
FuzzerInjectionPoint(91);
const v98 = v48.__proto__;
FuzzerInjectionPoint(92);
f51(v98, f51);
FuzzerInjectionPoint(93);
f51(v98, f51);
FuzzerInjectionPoint(94);
%OptimizeMaglevOnNextCall(f51);
FuzzerInjectionPoint(95);
f51(v50, v48);
FuzzerInjectionPoint(96);
let v102 = "string";
FuzzerInjectionPoint(97);
v102--;