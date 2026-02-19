
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return { e: -9007199254740991, __proto__: "isFrozen", b: 268435456, h: 268435456 };
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f0();
FuzzerInjectionPoint(5);
function f9(a10, a11, a12, a13) {
FuzzerInjectionPoint(6);
    return { ...f0, ...a12, __proto__: f0 };
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f9(9007199254740990, 1073741824, f0, 2147483648);
FuzzerInjectionPoint(9);
f9(2147483648, 9007199254740990, f0, 9007199254740990);
FuzzerInjectionPoint(10);
f9(1073741824, 1073741824, f0, 2147483648);
FuzzerInjectionPoint(11);
[];
FuzzerInjectionPoint(12);
const v20 = [-3.0,-6.218482968113619,0.938887202212197,-2.220446049250313e-16,1e-15,-1000000.0,-8.35733901240246,2.2250738585072014e-308,-3.0];
FuzzerInjectionPoint(13);
const v21 = [-Infinity,532.9570037247408,39.40085944333305,1e-15,-0.0,-1000.0,1e-15,-2.2250738585072014e-308,-459063.8853420996,3.0];
FuzzerInjectionPoint(14);
[-1000.0,-7.048116617507024e+306,-7.3001687924732845,0.9314247967618631,-1.59719906547014e+308,-2.220446049250313e-16,-3.0,-4.808213834350143];
FuzzerInjectionPoint(15);
class C23 {

    [v20] = v21;

}
FuzzerInjectionPoint(18);
const v24 = new C23();
FuzzerInjectionPoint(19);
const v25 = v24 ?? v24;
FuzzerInjectionPoint(20);
[2.0,-0.0,-6.214535182901292e+307,1000000.0,2.2250738585072014e-308,3.0,-5.0,0.3721518418862805];
FuzzerInjectionPoint(21);
[];
FuzzerInjectionPoint(22);
const v31 = C23?.constructor;
FuzzerInjectionPoint(23);
try { v31(); } catch (e) {}
FuzzerInjectionPoint(24);
const t23 = v31.constructor;
FuzzerInjectionPoint(25);
new t23();
FuzzerInjectionPoint(26);
class C36 {

}
FuzzerInjectionPoint(28);
function f37(a38, a39, a40) {
FuzzerInjectionPoint(29);
    ([4,-61572,9,1957989437,1073741824,128,-2]).push(a38);
FuzzerInjectionPoint(30);
    for (let v43 = 0; v43 < 5; v43++) {
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    const v44 = {};
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
new Map();
FuzzerInjectionPoint(35);
let v46 = 4096;
FuzzerInjectionPoint(36);
v46++;
FuzzerInjectionPoint(37);
new Int32Array(2);
FuzzerInjectionPoint(38);
-6n ^ -6n;
FuzzerInjectionPoint(39);
-6;
FuzzerInjectionPoint(40);
6 - 6;
FuzzerInjectionPoint(41);
function f58() {
FuzzerInjectionPoint(42);
    ("n").link();
FuzzerInjectionPoint(43);
    return { c: "n" };
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
f58.arguments;
FuzzerInjectionPoint(46);
f58[0] = f58;
FuzzerInjectionPoint(47);
0.6999560135022361 >> 0.6999560135022361;
FuzzerInjectionPoint(48);
function f66() {
FuzzerInjectionPoint(49);
}
FuzzerInjectionPoint(50);
function f67() {
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
f67.prototype = f67;
FuzzerInjectionPoint(53);
class C68 extends f67 {

    get h() {
FuzzerInjectionPoint(55);
    }

}
FuzzerInjectionPoint(57);
C68.prototype = C68;
FuzzerInjectionPoint(58);
C68.length = C68;
FuzzerInjectionPoint(59);
256 === 256;
FuzzerInjectionPoint(60);
Int8Array.d = Int8Array;
FuzzerInjectionPoint(61);
const v75 = new Uint32Array(3127);
FuzzerInjectionPoint(62);
function f77() {
FuzzerInjectionPoint(63);
    return v75;
FuzzerInjectionPoint(64);
}
FuzzerInjectionPoint(65);
function f78(a79, a80, a81, a82) {
FuzzerInjectionPoint(66);
    a79 / a79;
FuzzerInjectionPoint(67);
}
FuzzerInjectionPoint(68);
const v84 = (3127)?.entries;
FuzzerInjectionPoint(69);
try { v84.toString(); } catch (e) {}
FuzzerInjectionPoint(70);
const v86 = f77();
FuzzerInjectionPoint(71);
const v87 = f77();
FuzzerInjectionPoint(72);
v87?.constructor;
FuzzerInjectionPoint(73);
const v89 = v87.subarray(-5.771959226483423);
FuzzerInjectionPoint(74);
f77[389];
FuzzerInjectionPoint(75);
[BigInt64Array,f77,...BigInt64Array] = v86;
FuzzerInjectionPoint(76);
this.console;
FuzzerInjectionPoint(77);
for (let v95 = 0; v95 < 5; v95++) {
FuzzerInjectionPoint(78);
    const v96 = [,,,,];
FuzzerInjectionPoint(79);
    try { v96.every(); } catch (e) {}
FuzzerInjectionPoint(80);
}
FuzzerInjectionPoint(81);
-1073741823;
FuzzerInjectionPoint(82);
1073741823 && 1073741823;
FuzzerInjectionPoint(83);
Symbol.isConcatSpreadable.description;
FuzzerInjectionPoint(84);
const v107 = Symbol.for();
FuzzerInjectionPoint(85);
~185;
FuzzerInjectionPoint(86);
const v111 = [];
FuzzerInjectionPoint(87);
([]).concat(BigUint64Array).includes();
FuzzerInjectionPoint(88);
function f116() {
FuzzerInjectionPoint(89);
    const v117 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(90);
    function F118(a120, a121, a122, a123) {
FuzzerInjectionPoint(91);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(92);
        this.c = a123;
FuzzerInjectionPoint(93);
    }
FuzzerInjectionPoint(94);
    new F118(v111, v111, v107);
FuzzerInjectionPoint(95);
    new F118(536870889, v25, v89);
FuzzerInjectionPoint(96);
    new F118(52859, v111);
FuzzerInjectionPoint(97);
    const v127 = v111 ?? v111;
FuzzerInjectionPoint(98);
    for (let v128 = 0; v128 < 32; v128++) {
FuzzerInjectionPoint(99);
        const v129 = v128 + v128;
FuzzerInjectionPoint(100);
        try { ("p").valueOf(); } catch (e) {}
FuzzerInjectionPoint(101);
        const v133 = {

            valueOf() {
FuzzerInjectionPoint(103);
                super[9007199254740992n] = f37;
FuzzerInjectionPoint(104);
                return v129;
FuzzerInjectionPoint(105);
            },

        };
FuzzerInjectionPoint(107);
        Symbol["p" + v128] = v128;
FuzzerInjectionPoint(108);
    }
FuzzerInjectionPoint(109);
    for (let v135 = 0; v135 < 5; v135++) {
FuzzerInjectionPoint(110);
        let v136 = v135 & v135;
FuzzerInjectionPoint(111);
        v136--;
FuzzerInjectionPoint(112);
        const v138 = v117[v135];
FuzzerInjectionPoint(113);
        -v127;
FuzzerInjectionPoint(114);
        const v140 = [-Infinity,-1.2677287050728925e+308,0.26674598815677075,2.0];
FuzzerInjectionPoint(115);
        v140[7] = v135;
FuzzerInjectionPoint(116);
        -1.7976931348623157e+308 + -1.7976931348623157e+308;
FuzzerInjectionPoint(117);
        v140.fill;
FuzzerInjectionPoint(118);
        let v144 = v138 * v138;
FuzzerInjectionPoint(119);
        v144--;
FuzzerInjectionPoint(120);
        v138 != v138;
FuzzerInjectionPoint(121);
    }
FuzzerInjectionPoint(122);
    const v149 = undefined ?? undefined;
FuzzerInjectionPoint(123);
    v149 ?? v149;
FuzzerInjectionPoint(124);
    -4294967295 || -4294967295;
FuzzerInjectionPoint(125);
    return f116;
FuzzerInjectionPoint(126);
}
FuzzerInjectionPoint(127);
f116.d = f116;
FuzzerInjectionPoint(128);
f116();
FuzzerInjectionPoint(129);
%OptimizeMaglevOnNextCall(f116);
FuzzerInjectionPoint(130);
function f154() {
FuzzerInjectionPoint(131);
}
FuzzerInjectionPoint(132);
const v155 = f116();
FuzzerInjectionPoint(133);
let v156;
FuzzerInjectionPoint(134);
try { v156 = v155(); } catch (e) {}
FuzzerInjectionPoint(135);
try { v156(); } catch (e) {}