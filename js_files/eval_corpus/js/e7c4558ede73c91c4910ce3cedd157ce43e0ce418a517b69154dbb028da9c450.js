
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = -4;
FuzzerInjectionPoint(2);
class C3 {

    static #f;

    b = C3;

    d = v1;

    [v1];

    static 2725;

    static [2059845940] = 2059845940;

    [59561];

    get d() {
FuzzerInjectionPoint(11);
        const v20 = {

            [Symbol]() {
FuzzerInjectionPoint(13);
                Symbol[2059845940] = Symbol;
FuzzerInjectionPoint(14);
                function F7(a9, a10, a11, a12) {
FuzzerInjectionPoint(15);
                    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(16);
                }
FuzzerInjectionPoint(17);
                F7(C3, v1, 59561, v1);
FuzzerInjectionPoint(18);
                F7(v1);
FuzzerInjectionPoint(19);
                F7(59561, v1, v1);
FuzzerInjectionPoint(20);
                let v16 = 10;
FuzzerInjectionPoint(21);
                const v19 = {

                    next() {
FuzzerInjectionPoint(23);
                        v16--;
FuzzerInjectionPoint(24);
                        return this;
FuzzerInjectionPoint(25);
                    },

                };
FuzzerInjectionPoint(27);
            },

        };
FuzzerInjectionPoint(29);
    }

}
FuzzerInjectionPoint(31);
const v21 = new C3();
FuzzerInjectionPoint(32);
const v22 = new C3();
FuzzerInjectionPoint(33);
const v23 = new C3();
FuzzerInjectionPoint(34);
v23[59561] = v23;
FuzzerInjectionPoint(35);
class C24 {

    static #d;

    static g;

    9 = v1;

    #e;

    static #h = v1;

    [59561] = v22;

    static 7;

    [C3];

    set e(a26) {
FuzzerInjectionPoint(45);
        --v1;
FuzzerInjectionPoint(46);
        Math.imul(v1, v1);
FuzzerInjectionPoint(47);
    }

    [v1];

    static #f = 59561;

    e;

    static [v22];

    [v22] = v22;

    static #g = v22;

    [2059845940] = v21;

}
FuzzerInjectionPoint(56);
new C24();
FuzzerInjectionPoint(57);
const v31 = new C24();
FuzzerInjectionPoint(58);
v31[2059845940];
FuzzerInjectionPoint(59);
const v33 = new C24();
FuzzerInjectionPoint(60);
v33.e = v33;
FuzzerInjectionPoint(61);
try { ("type").codePointAt(v23); } catch (e) {}
FuzzerInjectionPoint(62);
new Int8Array(4096);
FuzzerInjectionPoint(63);
new Uint16Array(257);
FuzzerInjectionPoint(64);
new Int8Array(10);
FuzzerInjectionPoint(65);
const v45 = [-5.076625675905135,-4.2693864251855666e+307,-4.0,1.2082040232537916e+308,2.0,-3.0,-2.220446049250313e-16];
FuzzerInjectionPoint(66);
const v46 = [-101929.16008780431,-2.220446049250313e-16,0.3922064203833532,-940589.2954094579];
FuzzerInjectionPoint(67);
[-1000000000.0];
FuzzerInjectionPoint(68);
let v49;
FuzzerInjectionPoint(69);
try { v49 = ("throw").replaceAll(2.220446049250313e-16, 2.220446049250313e-16); } catch (e) {}
FuzzerInjectionPoint(70);
v49[2] = v49;
FuzzerInjectionPoint(71);
try { ("boolean").localeCompare(v45); } catch (e) {}
FuzzerInjectionPoint(72);
2355 / 2355;
FuzzerInjectionPoint(73);
BigUint64Array.name = BigUint64Array;
FuzzerInjectionPoint(74);
const v55 = new BigUint64Array(2355);
FuzzerInjectionPoint(75);
v55[391];
FuzzerInjectionPoint(76);
4082 >>> 4082;
FuzzerInjectionPoint(77);
new Float32Array(4082);
FuzzerInjectionPoint(78);
Uint8Array.prototype = Uint8Array;
FuzzerInjectionPoint(79);
let v63;
FuzzerInjectionPoint(80);
try { v63 = Uint8Array.from(2.220446049250313e-16); } catch (e) {}
FuzzerInjectionPoint(81);
try { v63.entries(); } catch (e) {}
FuzzerInjectionPoint(82);
v46 | 59561;
FuzzerInjectionPoint(83);
const v68 = Reflect.construct(C24, [], Float32Array);
FuzzerInjectionPoint(84);
try { v68.slice(4082, 2059845940); } catch (e) {}
FuzzerInjectionPoint(85);
const v70 = %WasmStruct();
FuzzerInjectionPoint(86);
const v71 = new Uint8Array(199);
FuzzerInjectionPoint(87);
try { ("a").trimLeft(); } catch (e) {}
FuzzerInjectionPoint(88);
const t87 = "b";
FuzzerInjectionPoint(89);
t87[0] = "b";
FuzzerInjectionPoint(90);
("d")[0];
FuzzerInjectionPoint(91);
class C77 {

    #e;

    static #c;

    get c() {
FuzzerInjectionPoint(95);
        Uint16Array();
FuzzerInjectionPoint(96);
        Uint32Array();
FuzzerInjectionPoint(97);
        BigUint64Array();
FuzzerInjectionPoint(98);
    }

}
FuzzerInjectionPoint(100);
const v83 = C77.prototype;
FuzzerInjectionPoint(101);
const v84 = new C77();
FuzzerInjectionPoint(102);
const v85 = v84?.constructor;
FuzzerInjectionPoint(103);
try { v85(); } catch (e) {}
FuzzerInjectionPoint(104);
let v87;
FuzzerInjectionPoint(105);
try { v87 = v85(); } catch (e) {}
FuzzerInjectionPoint(106);
const v88 = v87?.constructor;
FuzzerInjectionPoint(107);
try { v88(); } catch (e) {}
FuzzerInjectionPoint(108);
let v90 = new C77();
FuzzerInjectionPoint(109);
const v91 = new C77();
FuzzerInjectionPoint(110);
const v92 = v91?.constructor;
FuzzerInjectionPoint(111);
try { v92(); } catch (e) {}
FuzzerInjectionPoint(112);
class C94 extends C77 {

    static #valueOf(a96, a97) {
FuzzerInjectionPoint(114);
        super[v90 = C77] = v91;
FuzzerInjectionPoint(115);
    }

    [v84] = v84;

    static ["d"];

    ["a"] = "a";

    static 16;

    static #d;

    [v90];

}
FuzzerInjectionPoint(123);
let v98;
FuzzerInjectionPoint(124);
try { v98 = C94(); } catch (e) {}
FuzzerInjectionPoint(125);
const v99 = v98?.constructor;
FuzzerInjectionPoint(126);
try { v99(); } catch (e) {}
FuzzerInjectionPoint(127);
const v101 = new C94();
FuzzerInjectionPoint(128);
const v102 = new C94();
FuzzerInjectionPoint(129);
v102.a = v102;
FuzzerInjectionPoint(130);
const v103 = new C94();
FuzzerInjectionPoint(131);
const v104 = v103?.constructor;
FuzzerInjectionPoint(132);
try { v104(); } catch (e) {}
FuzzerInjectionPoint(133);
function f106(a107, a108) {
FuzzerInjectionPoint(134);
    const v115 = {

        ["a"](a110, a111, a112, a113) {
FuzzerInjectionPoint(136);
            super[v101];
FuzzerInjectionPoint(137);
        },

        [v71]: a107,

    };
FuzzerInjectionPoint(140);
    let v116;
FuzzerInjectionPoint(141);
    try { v116 = v115.toString(a108, v84, a108, a107); } catch (e) {}
FuzzerInjectionPoint(142);
    v116 ?? v116;
FuzzerInjectionPoint(143);
}
FuzzerInjectionPoint(144);
const v118 = v83?.constructor;
FuzzerInjectionPoint(145);
v118.name = v118;
FuzzerInjectionPoint(146);
try { v118(C77); } catch (e) {}
FuzzerInjectionPoint(147);
const v120 = f106(C94);
FuzzerInjectionPoint(148);
const v121 = f106(C94, "b");
FuzzerInjectionPoint(149);
v121 ?? v121;
FuzzerInjectionPoint(150);
const v123 = f106("a", "b");
FuzzerInjectionPoint(151);
v123 ?? v123;
FuzzerInjectionPoint(152);
const v125 = v123 ?? v123;
FuzzerInjectionPoint(153);
v125 ?? v125;
FuzzerInjectionPoint(154);
let v127;
FuzzerInjectionPoint(155);
try { v127 = v123.expm1(v123, v90, v120, "a", "b"); } catch (e) {}
FuzzerInjectionPoint(156);
v127 ?? v127;
FuzzerInjectionPoint(157);
v127 ?? v127;
FuzzerInjectionPoint(158);
function F130() {
FuzzerInjectionPoint(159);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(160);
}
FuzzerInjectionPoint(161);
const v132 = new F130();
FuzzerInjectionPoint(162);
v132.d = v132;
FuzzerInjectionPoint(163);
10000 >>> 10000;
FuzzerInjectionPoint(164);
-4294967296 - -4294967296;
FuzzerInjectionPoint(165);
let v138 = v98 * 378138425;
FuzzerInjectionPoint(166);
v138--;
FuzzerInjectionPoint(167);
const v140 = [-4294967296];
FuzzerInjectionPoint(168);
let v141;
FuzzerInjectionPoint(169);
try { v141 = v140.map(BigUint64Array); } catch (e) {}
FuzzerInjectionPoint(170);
v141 ?? v141;
FuzzerInjectionPoint(171);
[];
FuzzerInjectionPoint(172);
let v144 = 0;
FuzzerInjectionPoint(173);
v144 >>> v144;
FuzzerInjectionPoint(174);
do {
FuzzerInjectionPoint(175);
    v144++;
FuzzerInjectionPoint(176);
} while (v144 < 5)