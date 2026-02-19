
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new WeakSet();
FuzzerInjectionPoint(2);
const v8 = new Uint8Array(10);
FuzzerInjectionPoint(3);
v8.indexOf(-890750400);
FuzzerInjectionPoint(4);
512 / 512;
FuzzerInjectionPoint(5);
new Float64Array();
FuzzerInjectionPoint(6);
new Float64Array();
FuzzerInjectionPoint(7);
Uint8Array.prototype = Uint8Array;
FuzzerInjectionPoint(8);
new Uint8Array();
FuzzerInjectionPoint(9);
Int16Array.g = Int16Array;
FuzzerInjectionPoint(10);
const v20 = new Int16Array();
FuzzerInjectionPoint(11);
v20.g = v20;
FuzzerInjectionPoint(12);
1158 - 1158;
FuzzerInjectionPoint(13);
new Int32Array();
FuzzerInjectionPoint(14);
let v26 = 4096n;
FuzzerInjectionPoint(15);
v26++;
FuzzerInjectionPoint(16);
128 >>> 128;
FuzzerInjectionPoint(17);
const v30 = 128 % 128;
FuzzerInjectionPoint(18);
512 - 512;
FuzzerInjectionPoint(19);
512 % 512;
FuzzerInjectionPoint(20);
[53711,65536];
FuzzerInjectionPoint(21);
const v36 = [6,10,2072,12];
FuzzerInjectionPoint(22);
v36.toString();
FuzzerInjectionPoint(23);
~v36[3];
FuzzerInjectionPoint(24);
const v40 = [127];
FuzzerInjectionPoint(25);
-65537 - -65537;
FuzzerInjectionPoint(26);
-65537 === -65537;
FuzzerInjectionPoint(27);
function f46() {
FuzzerInjectionPoint(28);
    const v47 = [536870912,4];
FuzzerInjectionPoint(29);
    try { v47.unshift(v26); } catch (e) {}
FuzzerInjectionPoint(30);
    let v49 = v47[1];
FuzzerInjectionPoint(31);
    v49 - v49;
FuzzerInjectionPoint(32);
    const v51 = v49--;
FuzzerInjectionPoint(33);
    const v52 = v51 > v51;
FuzzerInjectionPoint(34);
    function F53() {
FuzzerInjectionPoint(35);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(36);
    }
FuzzerInjectionPoint(37);
    function f55(a56) {
FuzzerInjectionPoint(38);
        try { a56.g(f55); } catch (e) {}
FuzzerInjectionPoint(39);
        return F53;
FuzzerInjectionPoint(40);
    }
FuzzerInjectionPoint(41);
    try { new f55(v49); } catch (e) {}
FuzzerInjectionPoint(42);
    const v59 = [431779.9503099497,-1000.0,1.7976931348623157e+308,0.0,-5.825993659445466,2.0,-414904.2376400938,-475198.3239540403];
FuzzerInjectionPoint(43);
    Symbol.toPrimitive;
FuzzerInjectionPoint(44);
    try { new Date(-65537, 2447, v40, Int16Array, -65537, 512, -65537); } catch (e) {}
FuzzerInjectionPoint(45);
    const v64 = /Jabc|def/mdsgy;
FuzzerInjectionPoint(46);
    const v65 = /a(?!bbb|bb)c*/vgiy;
FuzzerInjectionPoint(47);
    function f66() {
FuzzerInjectionPoint(48);
    }
FuzzerInjectionPoint(49);
    function f67(a68) {
FuzzerInjectionPoint(50);
        return v59;
FuzzerInjectionPoint(51);
    }
FuzzerInjectionPoint(52);
    const v80 = {

        n(a70, a71) {
FuzzerInjectionPoint(54);
        },

        [v36]: v52,

        m(a73, a74, a75) {
FuzzerInjectionPoint(57);
            const t0 = a74.g;
FuzzerInjectionPoint(58);
            new t0(v65);
FuzzerInjectionPoint(59);
            v51 ?? v51;
FuzzerInjectionPoint(60);
            v47.__proto__ = v47;
FuzzerInjectionPoint(61);
            v64.length = 0;
FuzzerInjectionPoint(62);
            return f66;
FuzzerInjectionPoint(63);
        },

    };
FuzzerInjectionPoint(65);
    v49 % v30;
FuzzerInjectionPoint(66);
}
FuzzerInjectionPoint(67);
f46();
FuzzerInjectionPoint(68);
f46();
FuzzerInjectionPoint(69);
%OptimizeMaglevOnNextCall(f46);
FuzzerInjectionPoint(70);
f46();