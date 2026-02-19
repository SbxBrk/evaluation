
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint8ClampedArray(128);
FuzzerInjectionPoint(2);
let v3 = 2372;
FuzzerInjectionPoint(3);
new Uint8Array(v3);
FuzzerInjectionPoint(4);
const v8 = new Uint8Array();
FuzzerInjectionPoint(5);
v8[446] = v8;
FuzzerInjectionPoint(6);
255 >> 255;
FuzzerInjectionPoint(7);
const v17 = new Map();
FuzzerInjectionPoint(8);
let v18 = -536870912;
FuzzerInjectionPoint(9);
v18++;
FuzzerInjectionPoint(10);
function F22(a24, a25, a26) {
FuzzerInjectionPoint(11);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(12);
    try { this.toString(); } catch (e) {}
FuzzerInjectionPoint(13);
    a24 % a24;
FuzzerInjectionPoint(14);
    a24 + a24;
FuzzerInjectionPoint(15);
    a25++;
FuzzerInjectionPoint(16);
    -a26;
FuzzerInjectionPoint(17);
    this.d = v17;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
new F22(255, 255);
FuzzerInjectionPoint(20);
new F22(-65536, 255, v18);
FuzzerInjectionPoint(21);
let v35 = 10;
FuzzerInjectionPoint(22);
v35 - v35;
FuzzerInjectionPoint(23);
const v38 = {};
FuzzerInjectionPoint(24);
class C39 {

}
FuzzerInjectionPoint(26);
function f41() {
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
class C42 extends f41 {

}
FuzzerInjectionPoint(30);
C42.e = C42;
FuzzerInjectionPoint(31);
const v43 = new C42();
FuzzerInjectionPoint(32);
v43[48762];
FuzzerInjectionPoint(33);
const v45 = new C42();
FuzzerInjectionPoint(34);
87 / 87;
FuzzerInjectionPoint(35);
87 * 87;
FuzzerInjectionPoint(36);
new Int16Array(87);
FuzzerInjectionPoint(37);
-7839n / -7839n;
FuzzerInjectionPoint(38);
function f58(a59, a60, a61) {
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
class C62 {

}
FuzzerInjectionPoint(42);
function f64() {
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
const v65 = [5.0,3.1473004763460626,-1e-15,0.9985603238262396];
FuzzerInjectionPoint(45);
let v66 = [-5.016902368907297,-40.10933855305109,-2.220446049250313e-16,442.6702235878097,Infinity];
FuzzerInjectionPoint(46);
let v67 = 1073741825;
FuzzerInjectionPoint(47);
v67--;
FuzzerInjectionPoint(48);
({"c":v35,"h":f64,"length":v66,} = v65);
FuzzerInjectionPoint(49);
try { v35.filter(v67, -4.0, f64, -834.4797486299489); } catch (e) {}
FuzzerInjectionPoint(50);
function f72(a73, a74) {
FuzzerInjectionPoint(51);
    a74--;
FuzzerInjectionPoint(52);
    v45.__proto__ = 110;
FuzzerInjectionPoint(53);
    C62 = Float32Array;
FuzzerInjectionPoint(54);
    function f76() {
FuzzerInjectionPoint(55);
        const v78 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x05,

            0x01, 0x60, 0x00, 0x01, 0x6F, 0x02, 0x18, 0x01, 0x07, 0x69,

            0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70,

            0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F, 0x76, 0x37, 0x36, 0x00,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A,

            0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x07, 0x01, 0x03,

            0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x0D, 0x01, 0x02, 0x00,

            0x41, 0x00, 0x0B, 0x00, 0x05, 0x00, 0x00, 0x00, 0x00, 0x00,

            0x0A, 0x01, 0x00,

        ])),

        { imports: {

            import_0_v76: f76,

        } });
FuzzerInjectionPoint(69);
    }
FuzzerInjectionPoint(70);
    let v79 = a74 | a74;
FuzzerInjectionPoint(71);
    v79++;
FuzzerInjectionPoint(72);
    let v81 = v79--;
FuzzerInjectionPoint(73);
    v81--;
FuzzerInjectionPoint(74);
    a74--;
FuzzerInjectionPoint(75);
    a74 / a74;
FuzzerInjectionPoint(76);
    a74 >>> a74;
FuzzerInjectionPoint(77);
    const v86 = {

        [a73]: a73,

        d: WeakSet,

        [WeakSet]: a74,

        h: a73,

        [a74]: WeakSet,

        b: C62,

    };
FuzzerInjectionPoint(85);
}
FuzzerInjectionPoint(86);
[-1.0,-544410.973093026,2.0,5.0,0.13458737066980075,0.04710499576515226,2.2250738585072014e-308,3.0];
FuzzerInjectionPoint(87);
const v88 = f41();
FuzzerInjectionPoint(88);
-v88;
FuzzerInjectionPoint(89);
const v90 = v88 / v88;
FuzzerInjectionPoint(90);
v90 / v90;
FuzzerInjectionPoint(91);
let v92;
FuzzerInjectionPoint(92);
try { v92 = f72(f58); } catch (e) {}
FuzzerInjectionPoint(93);
v92 ?? v92;
FuzzerInjectionPoint(94);
255 | 255;
FuzzerInjectionPoint(95);
try { Uint8Array(v88, v43, v88); } catch (e) {}
FuzzerInjectionPoint(96);
const v98 = new Uint8Array();
FuzzerInjectionPoint(97);
const v99 = v98.find(f72);
FuzzerInjectionPoint(98);
v99 ?? v99;
FuzzerInjectionPoint(99);
v3--;
FuzzerInjectionPoint(100);
const v108 = {

    m(a103, a104, a105) {
FuzzerInjectionPoint(102);
        super.d **= a105;
FuzzerInjectionPoint(103);
    },

};
FuzzerInjectionPoint(105);
function f109(a110) {
FuzzerInjectionPoint(106);
    async function f111(a112, a113, a114) {
FuzzerInjectionPoint(107);
    }
FuzzerInjectionPoint(108);
    const v115 = f111(a110, f109, a110);
FuzzerInjectionPoint(109);
    let v116;
FuzzerInjectionPoint(110);
    try { v116 = v115(); } catch (e) {}
FuzzerInjectionPoint(111);
    return v116;
FuzzerInjectionPoint(112);
}
FuzzerInjectionPoint(113);
f109.d = f109;
FuzzerInjectionPoint(114);
f109();
FuzzerInjectionPoint(115);
f109();
FuzzerInjectionPoint(116);
%OptimizeFunctionOnNextCall(f109);
FuzzerInjectionPoint(117);
const v119 = f109(f109);
FuzzerInjectionPoint(118);
v119 ?? v119;