
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    toString(a5) {
FuzzerInjectionPoint(3);
        let v6 = WebAssembly.JSTag;
FuzzerInjectionPoint(4);
        let v7 = new WebAssembly.Tag({parameters: ["f64", "i64", "f32", "i64", "i64", "i32", "i32", "f64"]});
FuzzerInjectionPoint(5);
        const v43 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x20,

            0x04, 0x60, 0x00, 0x00, 0x60, 0x08, 0x7C, 0x7E, 0x7D, 0x7E,

            0x7E, 0x7F, 0x7F, 0x7C, 0x00, 0x60, 0x06, 0x7E, 0x7D, 0x7C,

            0x7C, 0x7D, 0x7E, 0x00, 0x60, 0x04, 0x7D, 0x7C, 0x7D, 0x7C,

            0x01, 0x7C, 0x02, 0x18, 0x01, 0x07, 0x69, 0x6D, 0x70, 0x6F,

            0x72, 0x74, 0x73, 0x0B, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74,

            0x5F, 0x30, 0x5F, 0x76, 0x37, 0x04, 0x00, 0x01, 0x03, 0x02,

            0x01, 0x03, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A, 0x05, 0x01,

            0x00, 0x0D, 0x05, 0x02, 0x00, 0x00, 0x00, 0x02, 0x06, 0x01,

            0x00, 0x07, 0x0C, 0x02, 0x02, 0x77, 0x30, 0x00, 0x00, 0x03,

            0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A, 0xAB,

            0x01, 0x01, 0xA8, 0x01, 0x16, 0x01, 0x7D, 0x01, 0x7F, 0x01,

            0x7E, 0x01, 0x7E, 0x01, 0x7E, 0x01, 0x7E, 0x01, 0x7D, 0x01,

            0x7D, 0x01, 0x7D, 0x01, 0x7E, 0x01, 0x7E, 0x01, 0x7E, 0x01,

            0x7E, 0x01, 0x7C, 0x01, 0x7F, 0x01, 0x7F, 0x01, 0x7E, 0x01,

            0x7E, 0x01, 0x7D, 0x01, 0x7E, 0x01, 0x7C, 0x01, 0x7C, 0x43,

            0x06, 0x8A, 0x33, 0x3F, 0x21, 0x04, 0x41, 0x7F, 0x21, 0x05,

            0x42, 0x80, 0x80, 0x80, 0x80, 0x7E, 0x21, 0x06, 0x42, 0x94,

            0xA5, 0x03, 0x21, 0x07, 0x42, 0x81, 0x01, 0x21, 0x08, 0x42,

            0x80, 0x7E, 0x21, 0x09, 0x43, 0xC2, 0xAA, 0x0A, 0x49, 0x21,

            0x0A, 0x43, 0xA5, 0xD4, 0x68, 0xD3, 0x21, 0x0B, 0x43, 0x00,

            0x00, 0x00, 0xC0, 0x21, 0x0C, 0x42, 0xBB, 0x83, 0xD3, 0xA5,

            0x05, 0x21, 0x0D, 0x42, 0xF2, 0xE2, 0xB9, 0x84, 0x06, 0x21,

            0x0E, 0x42, 0xF1, 0xFF, 0xFF, 0xFF, 0x00, 0x21, 0x0F, 0x06,

            0x00, 0x20, 0x08, 0x20, 0x08, 0x20, 0x05, 0x1C, 0x01, 0x7E,

            0x21, 0x10, 0x07, 0x00, 0x21, 0x11, 0x21, 0x12, 0x21, 0x13,

            0x21, 0x14, 0x21, 0x15, 0x21, 0x16, 0x21, 0x17, 0x21, 0x18,

            0x20, 0x14, 0xB9, 0x21, 0x19, 0x07, 0x01, 0x20, 0x03, 0x0F,

            0x0B, 0x0B,

        ])),

        { imports: {

            import_0_v7: v7,

        } });
FuzzerInjectionPoint(39);
        const v44 = v43.exports;
FuzzerInjectionPoint(40);
        v44.w0(a5, "KTji", v44, "KTji");
FuzzerInjectionPoint(41);
        return -2.0;
FuzzerInjectionPoint(42);
    }

}
FuzzerInjectionPoint(44);
C3.prototype;
FuzzerInjectionPoint(45);
const v47 = new C3();
FuzzerInjectionPoint(46);
const v48 = new C3();
FuzzerInjectionPoint(47);
try { v48.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(48);
const v50 = v48?.constructor;
FuzzerInjectionPoint(49);
try { new v50(); } catch (e) {}
FuzzerInjectionPoint(50);
let v52;
FuzzerInjectionPoint(51);
try { v52 = new v50(); } catch (e) {}
FuzzerInjectionPoint(52);
const v53 = v52?.__lookupSetter__;
FuzzerInjectionPoint(53);
try { new v53(v47); } catch (e) {}
FuzzerInjectionPoint(54);
new C3();
FuzzerInjectionPoint(55);
const v57 = ([2023043387,3022,-43326,-12,-2,4294967295])[5];
FuzzerInjectionPoint(56);
v57 > v57;
FuzzerInjectionPoint(57);
256 ^ 256;
FuzzerInjectionPoint(58);
BigInt64Array.e = BigInt64Array;
FuzzerInjectionPoint(59);
try { new BigInt64Array(-2.0, "KTji", "KTji"); } catch (e) {}
FuzzerInjectionPoint(60);
const v63 = new BigInt64Array(256);
FuzzerInjectionPoint(61);
try { v63.slice(BigInt64Array, v63); } catch (e) {}
FuzzerInjectionPoint(62);
const v65 = [1253557978,-2147483647,7,-6446,8,1327332330,-65536];
FuzzerInjectionPoint(63);
const v67 = 0 >> 0;
FuzzerInjectionPoint(64);
v67 !== v67;
FuzzerInjectionPoint(65);
v65.length = 0;
FuzzerInjectionPoint(66);
[-1131437713];
FuzzerInjectionPoint(67);
([268435439,-268435456,128,127,-2147483649,4294967295,46414,65537])[2];
FuzzerInjectionPoint(68);
/a|bc?/vsgi;
FuzzerInjectionPoint(69);
const v74 = /(a*b|c)/dvg.flags;
FuzzerInjectionPoint(70);
const v76 = [-1000000.0,1.0,-683984.3733051163,-1000000000000.0,-4.0,-1000000000000.0];
FuzzerInjectionPoint(71);
function f77(a78, a79) {
FuzzerInjectionPoint(72);
    a79 ?? a79;
FuzzerInjectionPoint(73);
    delete v48[9];
FuzzerInjectionPoint(74);
    566411131 % 566411131;
FuzzerInjectionPoint(75);
    return v47;
FuzzerInjectionPoint(76);
}
FuzzerInjectionPoint(77);
v76.constructor = f77;
FuzzerInjectionPoint(78);
const v86 = v76.flat(255);
FuzzerInjectionPoint(79);
try { v86.flat(); } catch (e) {}
FuzzerInjectionPoint(80);
const v88 = [954545.8304809753,1000000.0,2.2250738585072014e-308,-1000000000000.0,1.7976931348623157e+308,0.0,1000000000.0,871.1872218021788,-1.1504838146038706e+308];
FuzzerInjectionPoint(81);
try { v88.at(-2.0); } catch (e) {}
FuzzerInjectionPoint(82);
v88[Symbol.toPrimitive] = f77;
FuzzerInjectionPoint(83);
const v92 = [-225867.51840773143,-383690.18876909756,0.0,-305.93887023942807,Infinity,-4.703174283849844e+307,-425064.2530632904,Infinity,-903.8478512334274];
FuzzerInjectionPoint(84);
v92[1] = v92;
FuzzerInjectionPoint(85);
const v93 = [341.48219581297667,-Infinity,-4.0,0.12241744615521422,-538616.9441243806,-2.220446049250313e-16];
FuzzerInjectionPoint(86);
v93[0] = v93;
FuzzerInjectionPoint(87);
function f96(a97, a98, a99, a100) {
FuzzerInjectionPoint(88);
    a97[5] = a97;
FuzzerInjectionPoint(89);
    a99[7];
FuzzerInjectionPoint(90);
    let v102;
FuzzerInjectionPoint(91);
    try { v102 = a97.unshift(a97); } catch (e) {}
FuzzerInjectionPoint(92);
    v102 * v102;
FuzzerInjectionPoint(93);
    a98 - a98;
FuzzerInjectionPoint(94);
    a98--;
FuzzerInjectionPoint(95);
    a98 + a98;
FuzzerInjectionPoint(96);
    return a98;
FuzzerInjectionPoint(97);
}
FuzzerInjectionPoint(98);
try { f96.toString(); } catch (e) {}
FuzzerInjectionPoint(99);
const v108 = f96(v93, -1199707794, v92);
FuzzerInjectionPoint(100);
const v109 = v108 >>> v108;
FuzzerInjectionPoint(101);
v109 - v109;
FuzzerInjectionPoint(102);
const v111 = [-9.748517953184995e+306,5.0,3.0,-1.540873150155452,2.0,0.17677200236301194,1e-15];
FuzzerInjectionPoint(103);
try { v111.slice(v50, v74); } catch (e) {}
FuzzerInjectionPoint(104);
try { Math.fround(0); } catch (e) {}
FuzzerInjectionPoint(105);
for (let v115 = 0; v115 < 25; v115++) {
FuzzerInjectionPoint(106);
    const v116 = v115 - v115;
FuzzerInjectionPoint(107);
    v116 >>> v116;
FuzzerInjectionPoint(108);
    const v118 = {};
FuzzerInjectionPoint(109);
    v118.h = v118;
FuzzerInjectionPoint(110);
    v118.d = 255;
FuzzerInjectionPoint(111);
    v118.d = v111;
FuzzerInjectionPoint(112);
    const v119 = {};
FuzzerInjectionPoint(113);
    v119.g = v119;
FuzzerInjectionPoint(114);
    v119.f = v119;
FuzzerInjectionPoint(115);
    v119.f = v119;
FuzzerInjectionPoint(116);
    v119.h = v119;
FuzzerInjectionPoint(117);
    const v120 = {};
FuzzerInjectionPoint(118);
    v120.e = v120;
FuzzerInjectionPoint(119);
    v120.d = 7;
FuzzerInjectionPoint(120);
    v120.c = v115;
FuzzerInjectionPoint(121);
    v120.e = 256;
FuzzerInjectionPoint(122);
    const v121 = {};
FuzzerInjectionPoint(123);
    v121.c = v121;
FuzzerInjectionPoint(124);
    v121.f = v121;
FuzzerInjectionPoint(125);
    v121.d = 7;
FuzzerInjectionPoint(126);
    v121.c = v115;
FuzzerInjectionPoint(127);
    let v123;
FuzzerInjectionPoint(128);
    try { v123 = ("p").toString(); } catch (e) {}
FuzzerInjectionPoint(129);
    try { v123.lastIndexOf("p"); } catch (e) {}
FuzzerInjectionPoint(130);
    let v125;
FuzzerInjectionPoint(131);
    try { v125 = ("p").localeCompare(v88); } catch (e) {}
FuzzerInjectionPoint(132);
    const v126 = v125 ?? v125;
FuzzerInjectionPoint(133);
    v126 ?? v126;
FuzzerInjectionPoint(134);
    const v128 = v108 + v115;
FuzzerInjectionPoint(135);
    v128 - v128;
FuzzerInjectionPoint(136);
    Math[v128] = v115;
FuzzerInjectionPoint(137);
}
FuzzerInjectionPoint(138);
const v130 = /(\p{gc=Nd}(?:ab)+(\1a)+)/usg;
FuzzerInjectionPoint(139);
v130.multiline = v130;
FuzzerInjectionPoint(140);
function f131() {
FuzzerInjectionPoint(141);
    const v132 = [11,-46062,11,8402];
FuzzerInjectionPoint(142);
    Object.defineProperty(v132, 4, { writable: true, enumerable: true, value: v132 });
FuzzerInjectionPoint(143);
    for (let v133 = 0; v133 < 5; v133++) {
FuzzerInjectionPoint(144);
        const v134 = v132[v133];
FuzzerInjectionPoint(145);
        v134 + v134;
FuzzerInjectionPoint(146);
    }
FuzzerInjectionPoint(147);
    return v132;
FuzzerInjectionPoint(148);
}
FuzzerInjectionPoint(149);
try { new f131(); } catch (e) {}
FuzzerInjectionPoint(150);
f131();
FuzzerInjectionPoint(151);
f131();
FuzzerInjectionPoint(152);
%OptimizeMaglevOnNextCall(f131);
FuzzerInjectionPoint(153);
f131();