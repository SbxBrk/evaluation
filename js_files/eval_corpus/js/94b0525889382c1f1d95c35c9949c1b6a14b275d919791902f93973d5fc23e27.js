
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1.542602906825882e+308,5.0,Infinity,1.0,-1.1314748825995606e+308,289126.15731298504];
FuzzerInjectionPoint(2);
const v1 = [-1000000000000.0,-2.6595540443243583e+307,-5.0,2.465973692363457,-Infinity,-513088.5839576473,7.558999900660201,2.220446049250313e-16,-5.217409147578445e+307,-288.4623750717385];
FuzzerInjectionPoint(3);
[-3.293668444407696,-75442.69928850979,216.5548023465151,-3.7997689989278373e+307,1.3512456124017904e+308,-1000.0,935.9013083726272];
FuzzerInjectionPoint(4);
/6/dvsiy;
FuzzerInjectionPoint(5);
const v4 = /gfoo(?=bar)baz/mdvgy;
FuzzerInjectionPoint(6);
const v5 = /.W/uds;
FuzzerInjectionPoint(7);
[v4,v0,v5,v1];
FuzzerInjectionPoint(8);
const v8 = [[v0,v5,v4]];
FuzzerInjectionPoint(9);
new Int32Array(5);
FuzzerInjectionPoint(10);
new Int8Array(1024);
FuzzerInjectionPoint(11);
new Int16Array(129);
FuzzerInjectionPoint(12);
try { new Int8Array(5, Int32Array, 5); } catch (e) {}
FuzzerInjectionPoint(13);
let v23 = new WebAssembly.Memory({ initial: 9, maximum: 14699, address: 'i32' });
FuzzerInjectionPoint(14);
try { v23.grow(); } catch (e) {}
FuzzerInjectionPoint(15);
try { new Float64Array(Float64Array, v8, Int32Array); } catch (e) {}
FuzzerInjectionPoint(16);
function f27(a28, a29, a30) {
FuzzerInjectionPoint(17);
    const v31 = a28?.trimRight;
FuzzerInjectionPoint(18);
    try { new v31(); } catch (e) {}
FuzzerInjectionPoint(19);
    a29 ?? a29;
FuzzerInjectionPoint(20);
    try { a30.type(); } catch (e) {}
FuzzerInjectionPoint(21);
    const v35 = a30++;
FuzzerInjectionPoint(22);
    v35 >>> v35;
FuzzerInjectionPoint(23);
    const v38 = new Set();
FuzzerInjectionPoint(24);
    try { v38.clear(); } catch (e) {}
FuzzerInjectionPoint(25);
    const v40 = [3.0,0.3833305046268378,5.0,538.6410799545085,1000000000.0,-1000000000000.0,0.42671610529362636];
FuzzerInjectionPoint(26);
    const v41 = [-0.0,-1000000000.0,-4.104578421082294,272697.5454249114,2.0,785016.518775908,0.8739663641742147,-1e-15,0.0];
FuzzerInjectionPoint(27);
    try { ("unshift").fixed(); } catch (e) {}
FuzzerInjectionPoint(28);
    v41["unshift"](Float64Array, v40);
FuzzerInjectionPoint(29);
    const v45 = new Int8Array();
FuzzerInjectionPoint(30);
    try { v45.set(v38); } catch (e) {}
FuzzerInjectionPoint(31);
    v45.join();
FuzzerInjectionPoint(32);
    const v50 = constructor();
FuzzerInjectionPoint(33);
    const v51 = v50?.TypeError;
FuzzerInjectionPoint(34);
    try { new v51(v50); } catch (e) {}
FuzzerInjectionPoint(35);
    v50.constructor = SyntaxError;
FuzzerInjectionPoint(36);
    constructor(v50).message;
FuzzerInjectionPoint(37);
    function f55(a56, a57, a58, a59) {
FuzzerInjectionPoint(38);
        a58.pop();
FuzzerInjectionPoint(39);
    }
FuzzerInjectionPoint(40);
    f55.length = f55;
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
f27.b = f27;
FuzzerInjectionPoint(43);
const v61 = f27("toString", undefined, v23);
FuzzerInjectionPoint(44);
v61 ?? v61;
FuzzerInjectionPoint(45);
%OptimizeMaglevOnNextCall(f27);
FuzzerInjectionPoint(46);
let v63 = 128;
FuzzerInjectionPoint(47);
const v64 = new Float64Array(v63);
FuzzerInjectionPoint(48);
try { v64.filter(v63); } catch (e) {}
FuzzerInjectionPoint(49);
try { new this(f27); } catch (e) {}
FuzzerInjectionPoint(50);
const v68 = this.console;
FuzzerInjectionPoint(51);
let v69;
FuzzerInjectionPoint(52);
try { v69 = v68.profile(); } catch (e) {}
FuzzerInjectionPoint(53);
v69 ?? v69;
FuzzerInjectionPoint(54);
const v71 = v68.profileEnd();
FuzzerInjectionPoint(55);
v71 ?? v71;
FuzzerInjectionPoint(56);
try { ("pop").trimEnd(); } catch (e) {}
FuzzerInjectionPoint(57);
const v75 = ("pop")[1];
FuzzerInjectionPoint(58);
try { v75.toLocaleLowerCase(); } catch (e) {}
FuzzerInjectionPoint(59);
("bigint")[5];
FuzzerInjectionPoint(60);
let v79 = 2098;
FuzzerInjectionPoint(61);
v79--;
FuzzerInjectionPoint(62);
new BigUint64Array();
FuzzerInjectionPoint(63);
function f83() {
FuzzerInjectionPoint(64);
    const v85 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(65);
    for (let v86 = 0; v86 < 5; v86++) {
FuzzerInjectionPoint(66);
        v86 >>> v86;
FuzzerInjectionPoint(67);
        v86 - v86;
FuzzerInjectionPoint(68);
        const v90 = ([v85,-163530867,v85]).pop();
FuzzerInjectionPoint(69);
        v90[4] = v90;
FuzzerInjectionPoint(70);
        let v91;
FuzzerInjectionPoint(71);
        try { v91 = v90.findLastIndex(Float64Array); } catch (e) {}
FuzzerInjectionPoint(72);
        v91 ?? v91;
FuzzerInjectionPoint(73);
    }
FuzzerInjectionPoint(74);
    return -163530867;
FuzzerInjectionPoint(75);
}
FuzzerInjectionPoint(76);
f83.length;
FuzzerInjectionPoint(77);
f83();
FuzzerInjectionPoint(78);
f83();
FuzzerInjectionPoint(79);
const v96 = v64 === "bigint";
FuzzerInjectionPoint(80);
v96 && v96;
FuzzerInjectionPoint(81);
Int8Array.buffer &= 732;
FuzzerInjectionPoint(82);
v63 |= v63;
FuzzerInjectionPoint(83);
127 | 127;
FuzzerInjectionPoint(84);
127 !== 127;
FuzzerInjectionPoint(85);
Int16Array.a = Int16Array;
FuzzerInjectionPoint(86);
const v102 = new Int16Array(127);
FuzzerInjectionPoint(87);
/abc?/musg;
FuzzerInjectionPoint(88);
-1000.0 >> -1000.0;
FuzzerInjectionPoint(89);
753.8442648431521 + 753.8442648431521;
FuzzerInjectionPoint(90);
173 >>> 173;
FuzzerInjectionPoint(91);
v102.length ||= -1000.0;
FuzzerInjectionPoint(92);
function f110() {
FuzzerInjectionPoint(93);
}
FuzzerInjectionPoint(94);
const v111 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(95);
v111[2];
FuzzerInjectionPoint(96);
const v113 = {};
FuzzerInjectionPoint(97);
v113.b = v113;
FuzzerInjectionPoint(98);
const v115 = new Proxy(v111, v113);
FuzzerInjectionPoint(99);
try { v115.fill("pop"); } catch (e) {}
FuzzerInjectionPoint(100);
let v117;
FuzzerInjectionPoint(101);
try { v117 = v115.pop(); } catch (e) {}
FuzzerInjectionPoint(102);
v117 ?? v117;
FuzzerInjectionPoint(103);
const v119 = new Int8Array(173);
FuzzerInjectionPoint(104);
const v120 = v119.lastIndexOf(753.8442648431521);
FuzzerInjectionPoint(105);
const v121 = v120 - v120;
FuzzerInjectionPoint(106);
v121 >>> v121;
FuzzerInjectionPoint(107);