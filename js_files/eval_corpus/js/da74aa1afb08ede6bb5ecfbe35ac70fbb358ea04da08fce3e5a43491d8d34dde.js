
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.a = -2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
let v3 = new F0();
FuzzerInjectionPoint(6);
const v4 = new F0();
FuzzerInjectionPoint(7);
const v5 = new F0();
FuzzerInjectionPoint(8);
const v6 = v5?.constructor;
FuzzerInjectionPoint(9);
try { new v6(); } catch (e) {}
FuzzerInjectionPoint(10);
let v9 = 56175n;
FuzzerInjectionPoint(11);
v9--;
FuzzerInjectionPoint(12);
-3n & -3n;
FuzzerInjectionPoint(13);
[-1000.0,-Infinity,-1.3901941212902424e+308,0.8903668597008833,-5.0,677722.7619875858,0.45187222366530244,-4.358633525356373,1e-15];
FuzzerInjectionPoint(14);
[1.2609841666636772e+308,0.7317829844887236,729086.2911495867,0.3714352179911199,-6.140838559026127,2.0,693.0410466520525];
FuzzerInjectionPoint(15);
const v15 = [725.7959388469517,-313633.4589069134];
FuzzerInjectionPoint(16);
const v16 = [3,-2119667382,9,-13459,7,8,129,127,1637864140,1389811442];
FuzzerInjectionPoint(17);
const v17 = [256];
FuzzerInjectionPoint(18);
const v18 = [-35763,0,59689,-2068756924,4294967296,8,-14,42383,1073741825];
FuzzerInjectionPoint(19);
class C19 {

    #o(a21, a22) {
FuzzerInjectionPoint(21);
        return "16";
FuzzerInjectionPoint(22);
    }

    #g = v18;

    n(a27, a28) {
FuzzerInjectionPoint(25);
        v3 = v5;
FuzzerInjectionPoint(26);
        const v29 = a28[v15];
FuzzerInjectionPoint(27);
        try { v29(v16, v17); } catch (e) {}
FuzzerInjectionPoint(28);
        return v9;
FuzzerInjectionPoint(29);
    }

    [v4];

    static 4294967296;

}
FuzzerInjectionPoint(33);
new C19();
FuzzerInjectionPoint(34);
new C19();
FuzzerInjectionPoint(35);
new C19();
FuzzerInjectionPoint(36);
undefined ?? undefined;
FuzzerInjectionPoint(37);
let v39 = new WebAssembly.Memory({ initial: 9, maximum: 14699, address: 'i32' });
FuzzerInjectionPoint(38);
try { v39.type(); } catch (e) {}
FuzzerInjectionPoint(39);
let v41;
FuzzerInjectionPoint(40);
try { v41 = v39.grow(); } catch (e) {}
FuzzerInjectionPoint(41);
function f43(a44, a45, a46) {
FuzzerInjectionPoint(42);
    try { a46.type(); } catch (e) {}
FuzzerInjectionPoint(43);
    const v48 = a46++;
FuzzerInjectionPoint(44);
    v48 - v48;
FuzzerInjectionPoint(45);
    const v50 = v48 >>> v48;
FuzzerInjectionPoint(46);
    v50 >>> v50;
FuzzerInjectionPoint(47);
    new Set();
FuzzerInjectionPoint(48);
    const v54 = [3.0,0.3833305046268378,5.0,538.6410799545085,1000000000.0,-1000000000000.0,0.42671610529362636];
FuzzerInjectionPoint(49);
    const v55 = [-0.0,-1000000000.0,-4.104578421082294,272697.5454249114,2.0,785016.518775908,0.8739663641742147,-1e-15,0.0];
FuzzerInjectionPoint(50);
    try { ("unshift").trimEnd(); } catch (e) {}
FuzzerInjectionPoint(51);
    v55["unshift"](Float64Array, v54);
FuzzerInjectionPoint(52);
    const v59 = new Int8Array();
FuzzerInjectionPoint(53);
    const v60 = v59.join();
FuzzerInjectionPoint(54);
    try { v60.normalize(); } catch (e) {}
FuzzerInjectionPoint(55);
    const v64 = constructor();
FuzzerInjectionPoint(56);
    v64.c = v64;
FuzzerInjectionPoint(57);
    v64.constructor = SyntaxError;
FuzzerInjectionPoint(58);
    const v65 = constructor(v64);
FuzzerInjectionPoint(59);
    v65.b = v65;
FuzzerInjectionPoint(60);
    function f66(a67, a68, a69, a70) {
FuzzerInjectionPoint(61);
        a69.pop();
FuzzerInjectionPoint(62);
    }
FuzzerInjectionPoint(63);
    f66.length = f66;
FuzzerInjectionPoint(64);
}
FuzzerInjectionPoint(65);
f43("toString", undefined, v39);
FuzzerInjectionPoint(66);
%OptimizeMaglevOnNextCall(f43);
FuzzerInjectionPoint(67);
let v73 = 128;
FuzzerInjectionPoint(68);
v73 >> v73;
FuzzerInjectionPoint(69);
const v75 = new Float64Array(v73);
FuzzerInjectionPoint(70);
v75.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(71);
this.Realm = this;
FuzzerInjectionPoint(72);
try { new this(f43); } catch (e) {}
FuzzerInjectionPoint(73);
const v79 = this.console;
FuzzerInjectionPoint(74);
let v80;
FuzzerInjectionPoint(75);
try { v80 = v79.profile(); } catch (e) {}
FuzzerInjectionPoint(76);
v80 ?? v80;
FuzzerInjectionPoint(77);
v79.profileEnd();
FuzzerInjectionPoint(78);
"pop" == "pop";
FuzzerInjectionPoint(79);
("pop")[1];
FuzzerInjectionPoint(80);
const v87 = ("bigint")[5];
FuzzerInjectionPoint(81);
try { v87.link(v41); } catch (e) {}
FuzzerInjectionPoint(82);
let v89 = 2098;
FuzzerInjectionPoint(83);
const v90 = v89--;
FuzzerInjectionPoint(84);
v90 - v90;
FuzzerInjectionPoint(85);
new BigUint64Array();
FuzzerInjectionPoint(86);
function f94() {
FuzzerInjectionPoint(87);
    const v96 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(88);
    for (let v97 = 0; v97 < 5; v97++) {
FuzzerInjectionPoint(89);
        v97 - v97;
FuzzerInjectionPoint(90);
        const v100 = ([v96,-163530867,v96]).pop();
FuzzerInjectionPoint(91);
        v100[4] = v100;
FuzzerInjectionPoint(92);
        try { v100.findLastIndex(Float64Array); } catch (e) {}
FuzzerInjectionPoint(93);
    }
FuzzerInjectionPoint(94);
    return -163530867;
FuzzerInjectionPoint(95);
}
FuzzerInjectionPoint(96);
f94.caller = f94;
FuzzerInjectionPoint(97);
f94();
FuzzerInjectionPoint(98);
f94();
FuzzerInjectionPoint(99);
v75 === "bigint";
FuzzerInjectionPoint(100);
Int8Array.buffer &= 732;
FuzzerInjectionPoint(101);
v73 |= v73;
FuzzerInjectionPoint(102);
const v106 = 127 !== 127;
FuzzerInjectionPoint(103);
try { new Int16Array(v106, v106, v75); } catch (e) {}
FuzzerInjectionPoint(104);
Int16Array.a = Int16Array;
FuzzerInjectionPoint(105);
const v109 = new Int16Array(127);
FuzzerInjectionPoint(106);
/abc?/musg;
FuzzerInjectionPoint(107);
753.8442648431521 << 753.8442648431521;
FuzzerInjectionPoint(108);
173 >>> 173;
FuzzerInjectionPoint(109);
v109.length ||= -1000.0;
FuzzerInjectionPoint(110);
function f116() {
FuzzerInjectionPoint(111);
}
FuzzerInjectionPoint(112);
const v117 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(113);
const v118 = {};
FuzzerInjectionPoint(114);
v118.d = v118;
FuzzerInjectionPoint(115);
v118.b = v118;
FuzzerInjectionPoint(116);
const v120 = new Proxy(v117, v118);
FuzzerInjectionPoint(117);
let v121;
FuzzerInjectionPoint(118);
try { v121 = v120.pop(); } catch (e) {}
FuzzerInjectionPoint(119);
v121--;
FuzzerInjectionPoint(120);
const v123 = v121 ?? v121;
FuzzerInjectionPoint(121);
v123 % v123;
FuzzerInjectionPoint(122);
const v125 = new Int8Array(173);
FuzzerInjectionPoint(123);
const v126 = v125.lastIndexOf(753.8442648431521);
FuzzerInjectionPoint(124);
v126 - v126;