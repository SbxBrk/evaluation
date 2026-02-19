
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WeakSet();
FuzzerInjectionPoint(2);
const v5 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(4);
    const v7 = v5[v6];
FuzzerInjectionPoint(5);
    [v7,-163530867,v7];
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v9 = new Float32Array(166);
FuzzerInjectionPoint(8);
const v12 = new Float64Array(Float64Array);
FuzzerInjectionPoint(9);
v12[1];
FuzzerInjectionPoint(10);
const v15 = [-Infinity,-107.39089435523158,-3.0];
FuzzerInjectionPoint(11);
for (const v16 of v15) {
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
function f17(a18, a19) {
FuzzerInjectionPoint(14);
    const v21 = {

        get h() {
FuzzerInjectionPoint(16);
            return a19;
FuzzerInjectionPoint(17);
        },

    };
FuzzerInjectionPoint(19);
    return v21;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
try { f17.call(v1); } catch (e) {}
FuzzerInjectionPoint(22);
class C23 extends f17 {

    #d = f17;

}
FuzzerInjectionPoint(25);
try { new C23(); } catch (e) {}
FuzzerInjectionPoint(26);
try { new BigUint64Array(Float32Array, v9, Float32Array); } catch (e) {}
FuzzerInjectionPoint(27);
new BigUint64Array(9);
FuzzerInjectionPoint(28);
Uint16Array.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(29);
8 >> 8;
FuzzerInjectionPoint(30);
const v34 = [-4.237862728346893];
FuzzerInjectionPoint(31);
try { v34.findIndex(v15); } catch (e) {}
FuzzerInjectionPoint(32);
const v36 = [0.4269678398293921,633.2488714259616,479.7994084779614,0.0,-1.0,-2.0565168392226196,-4.0,-6.649394083173146e+307];
FuzzerInjectionPoint(33);
class C37 {

    m() {
FuzzerInjectionPoint(35);
    }

}
FuzzerInjectionPoint(37);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(38);
    class C39 extends C37 {

        [C37];

    }
FuzzerInjectionPoint(41);
    new C39();
FuzzerInjectionPoint(42);
    new C39();
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
const v42 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(50);
new Array(103 - 103);
FuzzerInjectionPoint(51);
const v47 = [-1e-15,-4.330929259182568,820.1156307580575,-0.0,0.5570433527999168];
FuzzerInjectionPoint(52);
function F48(a50, a51) {
FuzzerInjectionPoint(53);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(54);
    this.__proto__;
FuzzerInjectionPoint(55);
    a50[0] = a50;
FuzzerInjectionPoint(56);
    a51 ?? a51;
FuzzerInjectionPoint(57);
    function f54() {
FuzzerInjectionPoint(58);
        const v56 = ("valueOf").anchor();
FuzzerInjectionPoint(59);
        v56.search(v56);
FuzzerInjectionPoint(60);
        const v60 = new Int8Array();
FuzzerInjectionPoint(61);
        const v61 = { ...v60 };
FuzzerInjectionPoint(62);
    }
FuzzerInjectionPoint(63);
    [f54];
FuzzerInjectionPoint(64);
    255 - 255;
FuzzerInjectionPoint(65);
    new Int8Array(255);
FuzzerInjectionPoint(66);
    this.b = a50;
FuzzerInjectionPoint(67);
    this.e = v47;
FuzzerInjectionPoint(68);
    this.g = v34;
FuzzerInjectionPoint(69);
}
FuzzerInjectionPoint(70);
F48.b = F48;
FuzzerInjectionPoint(71);
const v67 = new F48(v34);
FuzzerInjectionPoint(72);
const v68 = v67?.constructor;
FuzzerInjectionPoint(73);
try { new v68(Float32Array, v9); } catch (e) {}
FuzzerInjectionPoint(74);
new F48(v47, v34);
FuzzerInjectionPoint(75);
new F48(v47, v36);
FuzzerInjectionPoint(76);
1 / 1;
FuzzerInjectionPoint(77);
new Uint32Array(709);
FuzzerInjectionPoint(78);
try { Float64Array.from(v67); } catch (e) {}
FuzzerInjectionPoint(79);
new Float64Array(2);
FuzzerInjectionPoint(80);
try { Uint32Array.bind(Uint32Array); } catch (e) {}
FuzzerInjectionPoint(81);
new Uint32Array(407);
FuzzerInjectionPoint(82);
/SnLa.Aa(?!bbb|bb)c*/dvgiy;
FuzzerInjectionPoint(83);
const v91 = new Uint32Array(3127);
FuzzerInjectionPoint(84);
try { new Float64Array(3127, Float64Array, 11); } catch (e) {}
FuzzerInjectionPoint(85);
new Float64Array(9);
FuzzerInjectionPoint(86);
-2.220446049250313e-16 % -2.220446049250313e-16;
FuzzerInjectionPoint(87);
class C105 {

    #p(a107) {
FuzzerInjectionPoint(89);
        for (const v108 of a107) {
FuzzerInjectionPoint(90);
            const v111 = {

                set d(a110) {
FuzzerInjectionPoint(92);
                },

            };
FuzzerInjectionPoint(94);
            class C117 {

                static [65535] = 16;

                128;

                [257];

            }
FuzzerInjectionPoint(99);
        }
FuzzerInjectionPoint(100);
    }

}
FuzzerInjectionPoint(102);
C105.length;
FuzzerInjectionPoint(103);
Object.defineProperty(Array(), 1485219502, { value: -2.220446049250313e-16 });
FuzzerInjectionPoint(104);
class C122 {

    valueOf(a124) {
FuzzerInjectionPoint(106);
    }

    static 536870887 = WeakMap;

}
FuzzerInjectionPoint(109);
const v126 = {};
FuzzerInjectionPoint(110);
v126.e = v126;
FuzzerInjectionPoint(111);
247 - 247;
FuzzerInjectionPoint(112);
247 - 247;
FuzzerInjectionPoint(113);
new Array(8);
FuzzerInjectionPoint(114);
9007199254740992 ^ 9007199254740992;
FuzzerInjectionPoint(115);
!556.780688851456;
FuzzerInjectionPoint(116);
1751805012 * 1751805012;
FuzzerInjectionPoint(117);
try { Date.bind(9007199254740992); } catch (e) {}
FuzzerInjectionPoint(118);
const v140 = new Date();
FuzzerInjectionPoint(119);
const v141 = v140?.setFullYear;
FuzzerInjectionPoint(120);
try { new v141(-30810, v12, 2); } catch (e) {}
FuzzerInjectionPoint(121);
v140.setMonth(Date, 1751805012);
FuzzerInjectionPoint(122);
class C147 {

}
FuzzerInjectionPoint(124);
C147.name = C147;
FuzzerInjectionPoint(125);
const v149 = [-195.9747112704382,NaN,639.4777101822372,-0.0,0.02378792146182207];
FuzzerInjectionPoint(126);
try { v149.reduceRight(v42); } catch (e) {}
FuzzerInjectionPoint(127);
v149.fill(1293);
FuzzerInjectionPoint(128);
class C152 {

}
FuzzerInjectionPoint(130);
try { new C152(); } catch (e) {}
FuzzerInjectionPoint(131);
4.026631137069517e+307 * 4.026631137069517e+307;
FuzzerInjectionPoint(132);
const t134 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(133);
t134[102] = 4.026631137069517e+307;
FuzzerInjectionPoint(134);
new Map();
FuzzerInjectionPoint(135);
let v159;
FuzzerInjectionPoint(136);
try { v159 = C147.keyFor(8, 9, Array, 9); } catch (e) {}
FuzzerInjectionPoint(137);
v159 ?? v159;
FuzzerInjectionPoint(138);
try { ("async").small(); } catch (e) {}
FuzzerInjectionPoint(139);
const v165 = { execution: "async", type: "minor" };
FuzzerInjectionPoint(140);
const v166 = v165?.__lookupSetter__;
FuzzerInjectionPoint(141);
try { new v166(Array); } catch (e) {}
FuzzerInjectionPoint(142);
gc(v165);
FuzzerInjectionPoint(143);
v91.join(BigUint64Array);
FuzzerInjectionPoint(144);
function F171(a173, a174, a175) {
FuzzerInjectionPoint(145);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(146);
    this.c = 4294967295n;
FuzzerInjectionPoint(147);
}
FuzzerInjectionPoint(148);
try { new F171(BigUint64Array, 4294967295n, 4294967295n); } catch (e) {}
FuzzerInjectionPoint(149);
const v180 = ("d")?.trimRight;
FuzzerInjectionPoint(150);
try { new v180(); } catch (e) {}
FuzzerInjectionPoint(151);
Date.length = Date;
FuzzerInjectionPoint(152);
const v187 = Date.UTC(3459, 512, 9, 9, 512, 9);
FuzzerInjectionPoint(153);
class C188 {

}
FuzzerInjectionPoint(155);
try { new C188(); } catch (e) {}
FuzzerInjectionPoint(156);
C188["p" + 8] = 8;
FuzzerInjectionPoint(157);
57661 + 57661;
FuzzerInjectionPoint(158);
let v198 = -2147483648;
FuzzerInjectionPoint(159);
v198--;
FuzzerInjectionPoint(160);
[-47675,-64045,1376283592,4,2147483649,-65537,512,-16873,268435440,-2];
FuzzerInjectionPoint(161);
let v203 = 0;
FuzzerInjectionPoint(162);
v203++;
FuzzerInjectionPoint(163);
try { new Int16Array(2, Int16Array, 1894424654); } catch (e) {}
FuzzerInjectionPoint(164);
const v208 = new Int16Array();
FuzzerInjectionPoint(165);
try { v208.reduceRight(57661); } catch (e) {}
FuzzerInjectionPoint(166);
class C211 extends Int16Array.constructor {

}
FuzzerInjectionPoint(168);
C211.prototype;
FuzzerInjectionPoint(169);
const v214 = [1000000000.0,1000000000000.0,-1.6262575246699304e+308,-0.0,0.9853739248924984,-1000.0,1000000000000.0,-5927.62077511067,1.4423988569664292];
FuzzerInjectionPoint(170);
let v215;
FuzzerInjectionPoint(171);
try { v215 = v203.toSorted(v214); } catch (e) {}
FuzzerInjectionPoint(172);
v215 ?? v215;
FuzzerInjectionPoint(173);
Uint8ClampedArray.bind(447);
FuzzerInjectionPoint(174);
-532849.2521237191 % -532849.2521237191;
FuzzerInjectionPoint(175);
try { ("TeAz").localeCompare(v187); } catch (e) {}
FuzzerInjectionPoint(176);
({ ..."TeAz" })[3];
FuzzerInjectionPoint(177);
128 - 128;