
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v3 = 944.1860510505498;
FuzzerInjectionPoint(3);
    v3--;
FuzzerInjectionPoint(4);
    const v11 = {

        ["MAX_SAFE_INTEGER"]: -1.0,

        b: -1.0,

        a: -1.0,

        [v3]: v3,

        e: v3,

        [-1.0](a6, a7) {
FuzzerInjectionPoint(11);
            try {
FuzzerInjectionPoint(12);
                ("MAX_SAFE_INTEGER").lastIndexOf(a7, 55849506);
FuzzerInjectionPoint(13);
            } catch(e10) {
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            return this;
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    try { v11.toString(); } catch (e) {}
FuzzerInjectionPoint(19);
    return v11;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);
f0();
FuzzerInjectionPoint(23);
const v16 = f0().a;
FuzzerInjectionPoint(24);
v16 * v16;
FuzzerInjectionPoint(25);
const v18 = [-455.42421195048814];
FuzzerInjectionPoint(26);
try { v18.findLastIndex(v16); } catch (e) {}
FuzzerInjectionPoint(27);
[3.0,-3.344380660121005e+306,7.861815739172862,-1000000000000.0,-735728.0531624414,0.4099173266961884,0.17423675533952154,-1.0,-1.2065581749354671e+308];
FuzzerInjectionPoint(28);
[-135827.99023329723,Infinity,-0.0,-1.0,2.2250738585072014e-308,0.17500967737477957,-4.51816264384449,-3.367086041632606e+307,227.35206537027534,73969.73129471252];
FuzzerInjectionPoint(29);
let v23 = -14;
FuzzerInjectionPoint(30);
v23++;
FuzzerInjectionPoint(31);
let v25 = v23 & v23;
FuzzerInjectionPoint(32);
v25++;
FuzzerInjectionPoint(33);
4096 - 4096;
FuzzerInjectionPoint(34);
const v29 = ~4096;
FuzzerInjectionPoint(35);
v29 | v29;
FuzzerInjectionPoint(36);
Uint8ClampedArray.name = Uint8ClampedArray;
FuzzerInjectionPoint(37);
new Uint8ClampedArray(7);
FuzzerInjectionPoint(38);
new BigUint64Array(1024);
FuzzerInjectionPoint(39);
try { ("isSafeInteger").codePointAt(v25); } catch (e) {}
FuzzerInjectionPoint(40);
let v43 = 257;
FuzzerInjectionPoint(41);
v43++;
FuzzerInjectionPoint(42);
let v46 = 4527n;
FuzzerInjectionPoint(43);
let v47 = v46--;
FuzzerInjectionPoint(44);
v47--;
FuzzerInjectionPoint(45);
const v51 = new Int8Array();
FuzzerInjectionPoint(46);
try { v51.entries(); } catch (e) {}
FuzzerInjectionPoint(47);
class C53 {

}
FuzzerInjectionPoint(49);
function f54() {
FuzzerInjectionPoint(50);
    1e-15 - 1e-15;
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
const v58 = f54();
FuzzerInjectionPoint(53);
v58 ?? v58;
FuzzerInjectionPoint(54);
f54();
FuzzerInjectionPoint(55);
new Uint8ClampedArray();
FuzzerInjectionPoint(56);
512 ^ 512;
FuzzerInjectionPoint(57);
const v64 = 512 >> 512;
FuzzerInjectionPoint(58);
new Uint8ClampedArray();
FuzzerInjectionPoint(59);
-62202n <= -62202n;
FuzzerInjectionPoint(60);
let v71;
FuzzerInjectionPoint(61);
try { v71 = new BigUint64Array(); } catch (e) {}
FuzzerInjectionPoint(62);
function f73() {
FuzzerInjectionPoint(63);
}
FuzzerInjectionPoint(64);
try { f73(); } catch (e) {}
FuzzerInjectionPoint(65);
const v76 = new BigUint64Array(3916);
FuzzerInjectionPoint(66);
v76.g = v76;
FuzzerInjectionPoint(67);
function f77(a78, a79, a80) {
FuzzerInjectionPoint(68);
    a80 ?? a80;
FuzzerInjectionPoint(69);
    const v82 = a78 ?? a78;
FuzzerInjectionPoint(70);
    v82 ?? v82;
FuzzerInjectionPoint(71);
    a80 ?? a80;
FuzzerInjectionPoint(72);
    const v85 = a79 ?? a79;
FuzzerInjectionPoint(73);
    v85 ?? v85;
FuzzerInjectionPoint(74);
    const v87 = v76[185];
FuzzerInjectionPoint(75);
    v87 ^ v87;
FuzzerInjectionPoint(76);
    ~v87;
FuzzerInjectionPoint(77);
    function f92(a93, a94, a95) {
FuzzerInjectionPoint(78);
        const v97 = {

            ...f92,

            get f() {
FuzzerInjectionPoint(81);
                return 129;
FuzzerInjectionPoint(82);
            },

            h: a94,

            a: Int8Array,

        };
FuzzerInjectionPoint(86);
        return v97;
FuzzerInjectionPoint(87);
    }
FuzzerInjectionPoint(88);
    const v98 = f92?.bind;
FuzzerInjectionPoint(89);
    try { v98(f0); } catch (e) {}
FuzzerInjectionPoint(90);
    let v100;
FuzzerInjectionPoint(91);
    try { v100 = v98(Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(92);
    v100 ?? v100;
FuzzerInjectionPoint(93);
    const v102 = a78 ?? a78;
FuzzerInjectionPoint(94);
    v102 ?? v102;
FuzzerInjectionPoint(95);
    let v104 = 1024;
FuzzerInjectionPoint(96);
    v104--;
FuzzerInjectionPoint(97);
    Uint16Array.length;
FuzzerInjectionPoint(98);
    function f108(a109) {
FuzzerInjectionPoint(99);
        return v104;
FuzzerInjectionPoint(100);
    }
FuzzerInjectionPoint(101);
    try { f108(10); } catch (e) {}
FuzzerInjectionPoint(102);
    Uint16Array.toString = f108;
FuzzerInjectionPoint(103);
    const v111 = a80 ?? a80;
FuzzerInjectionPoint(104);
    const v112 = v111 ?? v111;
FuzzerInjectionPoint(105);
    v112 ?? v112;
FuzzerInjectionPoint(106);
    class C116 {

        static [v64] = 16;

        128;

        [257];

    }
FuzzerInjectionPoint(111);
    try { new C116(); } catch (e) {}
FuzzerInjectionPoint(112);
    let v118;
FuzzerInjectionPoint(113);
    try { v118 = new C116(); } catch (e) {}
FuzzerInjectionPoint(114);
    v118[257] = v118;
FuzzerInjectionPoint(115);
    const v123 = {

        [a78](a120, a121) {
FuzzerInjectionPoint(117);
            a121 ?? a121;
FuzzerInjectionPoint(118);
        },

    };
FuzzerInjectionPoint(120);
    try { v123.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(121);
    try { v123.undefined(Map, v71); } catch (e) {}
FuzzerInjectionPoint(122);
    v123.undefined(v102, v102);
FuzzerInjectionPoint(123);
}
FuzzerInjectionPoint(124);
f77();
FuzzerInjectionPoint(125);
f77();
FuzzerInjectionPoint(126);
%OptimizeFunctionOnNextCall(f77);
FuzzerInjectionPoint(127);
f77();