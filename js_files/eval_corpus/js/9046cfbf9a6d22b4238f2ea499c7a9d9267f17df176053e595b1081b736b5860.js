
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.f = -12259;
FuzzerInjectionPoint(4);
    this.h = -12259;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v3 = new F0();
FuzzerInjectionPoint(7);
const v4 = new F0();
FuzzerInjectionPoint(8);
const v5 = new F0();
FuzzerInjectionPoint(9);
const v6 = /a*?/mudsy;
FuzzerInjectionPoint(10);
const v7 = /w/dgiy;
FuzzerInjectionPoint(11);
v7.c = v7;
FuzzerInjectionPoint(12);
/ab\b\d\bcd*/mdvs;
FuzzerInjectionPoint(13);
function f9(a10, a11, a12) {
FuzzerInjectionPoint(14);
    a10.f = a10;
FuzzerInjectionPoint(15);
    a12.multiline = a12;
FuzzerInjectionPoint(16);
    const v22 = {

        2789: a10,

        [v3]: a10,

        [-2]: v6,

        f: v7,

        a: F0,

        p(a14, a15, a16) {
FuzzerInjectionPoint(23);
            %VerifyType(a12);
FuzzerInjectionPoint(24);
            let v17 = 10;
FuzzerInjectionPoint(25);
            for (; v17--;) {
FuzzerInjectionPoint(26);
                v4[v5] %= v17;
FuzzerInjectionPoint(27);
                const v19 = v5.h;
FuzzerInjectionPoint(28);
                try {
FuzzerInjectionPoint(29);
                    super.getUTCDate(v4, v19, this);
FuzzerInjectionPoint(30);
                } catch(e21) {
FuzzerInjectionPoint(31);
                }
FuzzerInjectionPoint(32);
            }
FuzzerInjectionPoint(33);
            return F0;
FuzzerInjectionPoint(34);
        },

    };
FuzzerInjectionPoint(36);
    const v23 = v22?.propertyIsEnumerable;
FuzzerInjectionPoint(37);
    let v24;
FuzzerInjectionPoint(38);
    try { v24 = new v23(v3); } catch (e) {}
FuzzerInjectionPoint(39);
    v24 ?? v24;
FuzzerInjectionPoint(40);
    return v22;
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
f9.arguments = f9;
FuzzerInjectionPoint(43);
const v26 = f9(v5, v4, v7);
FuzzerInjectionPoint(44);
let v27;
FuzzerInjectionPoint(45);
try { v27 = v26.toString(); } catch (e) {}
FuzzerInjectionPoint(46);
try { v27.codePointAt(v7); } catch (e) {}
FuzzerInjectionPoint(47);
f9(v3, v4, v7);
FuzzerInjectionPoint(48);
const v30 = f9(v4, v3, v6);
FuzzerInjectionPoint(49);
Float32Array.d = Float32Array;
FuzzerInjectionPoint(50);
const v33 = new Float32Array(2);
FuzzerInjectionPoint(51);
v33[1] = v33;
FuzzerInjectionPoint(52);
try { v33.set(v30); } catch (e) {}
FuzzerInjectionPoint(53);
const v37 = new Float64Array(1024);
FuzzerInjectionPoint(54);
v37[712];
FuzzerInjectionPoint(55);
let v41;
FuzzerInjectionPoint(56);
try { v41 = Float32Array.from(Float32Array); } catch (e) {}
FuzzerInjectionPoint(57);
const v42 = v41?.findLastIndex;
FuzzerInjectionPoint(58);
try { new v42(F0); } catch (e) {}
FuzzerInjectionPoint(59);
const v44 = new Float32Array(1);
FuzzerInjectionPoint(60);
-564.4842455880791 != -564.4842455880791;
FuzzerInjectionPoint(61);
function f49() {
FuzzerInjectionPoint(62);
    return -1000000000000.0;
FuzzerInjectionPoint(63);
}
FuzzerInjectionPoint(64);
[-Infinity,1.2269257317579111e+308,0.7933771647709789,1.7734442562579006e+308,0.36826094161087597,-1000000.0,-4.0,0.12393579943150013,0.17984557877532426,-2.444393582386997];
FuzzerInjectionPoint(65);
const v51 = [-4.0];
FuzzerInjectionPoint(66);
let v52;
FuzzerInjectionPoint(67);
try { v52 = v51.findLastIndex(2); } catch (e) {}
FuzzerInjectionPoint(68);
v52 ?? v52;
FuzzerInjectionPoint(69);
[-3.0,0.5231549925602296,4.0,-2.220446049250313e-16,4.982695986893821,5.286158803492973e+307];
FuzzerInjectionPoint(70);
function f55(a56, a57, a58) {
FuzzerInjectionPoint(71);
    a58.h;
FuzzerInjectionPoint(72);
    ("message").match(a56);
FuzzerInjectionPoint(73);
    let v62 = undefined;
FuzzerInjectionPoint(74);
    const v63 = [-865879.4747004735];
FuzzerInjectionPoint(75);
    function f64() {
FuzzerInjectionPoint(76);
        v62--;
FuzzerInjectionPoint(77);
        const v66 = { ...v63 };
FuzzerInjectionPoint(78);
        return f55;
FuzzerInjectionPoint(79);
    }
FuzzerInjectionPoint(80);
    f64.name;
FuzzerInjectionPoint(81);
    a58--;
FuzzerInjectionPoint(82);
    return a56;
FuzzerInjectionPoint(83);
}
FuzzerInjectionPoint(84);
try { new f55(v44, v51, v5); } catch (e) {}
FuzzerInjectionPoint(85);
const v70 = [1000.0,-323987.56357325346,162.75605142519976,0.9626196313480858,-2.0,8.967731570180892,0.42333916775851266,-5.0,1.6672779574720629,Infinity];
FuzzerInjectionPoint(86);
[0.3679811015442972,-4.0,633.1948592154122,3.582226286988506,9.983632374499884,2.2250738585072014e-308];
FuzzerInjectionPoint(87);
[0.8006773145612027,Infinity,-678901.5931087072,-4.0,187.7750795626032,-1.1013745140676393e+308];
FuzzerInjectionPoint(88);
const v73 = [-2,3,9007199254740991,-2147483647,1577379320,-1024];
FuzzerInjectionPoint(89);
let v74;
FuzzerInjectionPoint(90);
try { v74 = v70.forEach(f49, v73); } catch (e) {}
FuzzerInjectionPoint(91);
v74 ?? v74;
FuzzerInjectionPoint(92);
let v76 = v70 ^ v70;
FuzzerInjectionPoint(93);
~v76;
FuzzerInjectionPoint(94);
v76--;
FuzzerInjectionPoint(95);
SharedArrayBuffer.d = SharedArrayBuffer;
FuzzerInjectionPoint(96);
const v81 = { maxByteLength: 256 };
FuzzerInjectionPoint(97);
v81.maxByteLength;
FuzzerInjectionPoint(98);
let v83 = 256;
FuzzerInjectionPoint(99);
v83 - v83;
FuzzerInjectionPoint(100);
268435456 + 268435456;
FuzzerInjectionPoint(101);
268435456 ^ 268435456;
FuzzerInjectionPoint(102);
const t98 = "undefined";
FuzzerInjectionPoint(103);
t98[5] = "undefined";
FuzzerInjectionPoint(104);
function f89(a90, a91, a92) {
FuzzerInjectionPoint(105);
    ({ ..."undefined" })[1];
FuzzerInjectionPoint(106);
    return 268435456;
FuzzerInjectionPoint(107);
}
FuzzerInjectionPoint(108);
f89.prototype;
FuzzerInjectionPoint(109);
const v96 = new SharedArrayBuffer(v83, v81);
FuzzerInjectionPoint(110);
BigUint64Array.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(111);
new BigUint64Array(v96);
FuzzerInjectionPoint(112);
function f100() {
FuzzerInjectionPoint(113);
    const t112 = -1;
FuzzerInjectionPoint(114);
    t112.__proto__ = 536870888n;
FuzzerInjectionPoint(115);
    let v103 = 2147483647;
FuzzerInjectionPoint(116);
    v103++;
FuzzerInjectionPoint(117);
    try { Math.expm1(f49); } catch (e) {}
FuzzerInjectionPoint(118);
    let v107;
FuzzerInjectionPoint(119);
    try { v107 = Math.expm1(v103); } catch (e) {}
FuzzerInjectionPoint(120);
    v107 + v107;
FuzzerInjectionPoint(121);
    return Math.asinh(v103);
FuzzerInjectionPoint(122);
}
FuzzerInjectionPoint(123);
-f100();
FuzzerInjectionPoint(124);
const v113 = -f100();
FuzzerInjectionPoint(125);
v113 + v113;
FuzzerInjectionPoint(126);
let v115 = [42720];
FuzzerInjectionPoint(127);
v115[0] = v115;
FuzzerInjectionPoint(128);
[65537];
FuzzerInjectionPoint(129);
function f117() {
FuzzerInjectionPoint(130);
    v115 = v70;
FuzzerInjectionPoint(131);
    const v118 = v81 > -564.4842455880791;
FuzzerInjectionPoint(132);
    !v118;
FuzzerInjectionPoint(133);
    v74 >>>= v118;
FuzzerInjectionPoint(134);
    let v120 = v83++;
FuzzerInjectionPoint(135);
    v120 == v120;
FuzzerInjectionPoint(136);
    v120--;
FuzzerInjectionPoint(137);
    for (const v124 in BigUint64Array) {
FuzzerInjectionPoint(138);
        break;
FuzzerInjectionPoint(139);
    }
FuzzerInjectionPoint(140);
    try { __proto__.constructor(); } catch (e) {}
FuzzerInjectionPoint(141);
    const v127 = __proto__.constructor();
FuzzerInjectionPoint(142);
    try { v127.constructor(); } catch (e) {}
FuzzerInjectionPoint(143);
    v120 = v83;
FuzzerInjectionPoint(144);
    ("unscopables").endsWith("unscopables");
FuzzerInjectionPoint(145);
    let v131;
FuzzerInjectionPoint(146);
    try {
FuzzerInjectionPoint(147);
    const t0 = "unscopables";
FuzzerInjectionPoint(148);
    v131 = t0();
FuzzerInjectionPoint(149);
    } catch (e) {}
FuzzerInjectionPoint(150);
    const v132 = v131 ?? v131;
FuzzerInjectionPoint(151);
    const v133 = v132 ?? v132;
FuzzerInjectionPoint(152);
    v133 ?? v133;
FuzzerInjectionPoint(153);
}
FuzzerInjectionPoint(154);
const v135 = f117();
FuzzerInjectionPoint(155);
const v136 = v135 ?? v135;
FuzzerInjectionPoint(156);
v136 ?? v136;
FuzzerInjectionPoint(157);
const v138 = f117();
FuzzerInjectionPoint(158);
v138 ?? v138;
FuzzerInjectionPoint(159);
%OptimizeFunctionOnNextCall(f117);
FuzzerInjectionPoint(160);
class C140 {

    static {
FuzzerInjectionPoint(162);
        for (let v143 = 0; v143 < 25; v143++) {
FuzzerInjectionPoint(163);
            v143 | v143;
FuzzerInjectionPoint(164);
        }
FuzzerInjectionPoint(165);
        [];
FuzzerInjectionPoint(166);
    }

}
FuzzerInjectionPoint(168);
C140.length = C140;
FuzzerInjectionPoint(169);
f117();