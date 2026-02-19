
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v4 = new WebAssembly.Memory({ initial: 9, maximum: 14699, address: 'i32' });
FuzzerInjectionPoint(2);
try { v4.grow(Int8Array); } catch (e) {}
FuzzerInjectionPoint(3);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(4);
    try { a10.type(); } catch (e) {}
FuzzerInjectionPoint(5);
    const v12 = a10++;
FuzzerInjectionPoint(6);
    v12 >>> v12;
FuzzerInjectionPoint(7);
    const v15 = new Set();
FuzzerInjectionPoint(8);
    const v16 = [3.0,0.3833305046268378,5.0,538.6410799545085,1000000000.0,-1000000000000.0,0.42671610529362636];
FuzzerInjectionPoint(9);
    const v17 = [-0.0,-1000000000.0,-4.104578421082294,272697.5454249114,2.0,785016.518775908,0.8739663641742147,-1e-15,0.0];
FuzzerInjectionPoint(10);
    try { v17.includes("toString"); } catch (e) {}
FuzzerInjectionPoint(11);
    v17["unshift"](Float64Array, v16);
FuzzerInjectionPoint(12);
    [0.5093363633504279,-2.220446049250313e-16,-770140.2550840684,-1.6419775390635512e+308,-1e-15,1.0,-3.0,-1.7435584940026449e+308];
FuzzerInjectionPoint(13);
    function f22(a23, a24, a25, a26) {
FuzzerInjectionPoint(14);
        a25.pop();
FuzzerInjectionPoint(15);
        const v28 = { ...v15 };
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f22.length = f22;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f7("toString", undefined, v4);
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(21);
const v30 = new Int8Array(732);
FuzzerInjectionPoint(22);
let v31 = 128;
FuzzerInjectionPoint(23);
v31 | v31;
FuzzerInjectionPoint(24);
try { new Float64Array(732, undefined, Int8Array); } catch (e) {}
FuzzerInjectionPoint(25);
const v35 = new Float64Array(v31);
FuzzerInjectionPoint(26);
const v37 = this?.TypeError;
FuzzerInjectionPoint(27);
try { new v37(f7); } catch (e) {}
FuzzerInjectionPoint(28);
const v39 = this.console;
FuzzerInjectionPoint(29);
try { v39.profile(); } catch (e) {}
FuzzerInjectionPoint(30);
v39.profileEnd();
FuzzerInjectionPoint(31);
let v42 = "bigint";
FuzzerInjectionPoint(32);
("pop")[1];
FuzzerInjectionPoint(33);
const v55 = {

    3: v30,

    ..."toString",

    __proto__: v30,

    g: "pop",

    valueOf(a47, a48) {
FuzzerInjectionPoint(39);
        super.a;
FuzzerInjectionPoint(40);
        %VerifyType(v30);
FuzzerInjectionPoint(41);
    },

    e: v42,

    o(a51, a52) {
FuzzerInjectionPoint(44);
        return v42;
FuzzerInjectionPoint(45);
    },

    [255](a54) {
FuzzerInjectionPoint(47);
        v42 &= v42;
FuzzerInjectionPoint(48);
    },

    c: "pop",

    f: "pop",

    b: v42,

};
FuzzerInjectionPoint(53);
const v56 = typeof v35;
FuzzerInjectionPoint(54);
("bigint")[5];
FuzzerInjectionPoint(55);
let v59 = 2098;
FuzzerInjectionPoint(56);
v59--;
FuzzerInjectionPoint(57);
new BigUint64Array(v59);
FuzzerInjectionPoint(58);
function f63() {
FuzzerInjectionPoint(59);
    const v65 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(60);
    for (let v66 = 0; v66 < 5; v66++) {
FuzzerInjectionPoint(61);
        v66 - v66;
FuzzerInjectionPoint(62);
        const v69 = ([v65,-163530867,v65]).pop();
FuzzerInjectionPoint(63);
        try { v69.findLastIndex(Float64Array); } catch (e) {}
FuzzerInjectionPoint(64);
    }
FuzzerInjectionPoint(65);
    return -163530867;
FuzzerInjectionPoint(66);
}
FuzzerInjectionPoint(67);
f63();
FuzzerInjectionPoint(68);
f63();
FuzzerInjectionPoint(69);
v56 === "bigint";
FuzzerInjectionPoint(70);
v30.buffer &= 732;
FuzzerInjectionPoint(71);
v31 |= v31;
FuzzerInjectionPoint(72);
127 !== 127;
FuzzerInjectionPoint(73);
Int16Array.a = Int16Array;
FuzzerInjectionPoint(74);
const v77 = new Int16Array(127);
FuzzerInjectionPoint(75);
173 >>> 173;
FuzzerInjectionPoint(76);
v77.length ||= -1000.0;
FuzzerInjectionPoint(77);
v30.length >>= 127;
FuzzerInjectionPoint(78);
47943n % 47943n;
FuzzerInjectionPoint(79);
function f89() {
FuzzerInjectionPoint(80);
}
FuzzerInjectionPoint(81);
f89.caller = f89;
FuzzerInjectionPoint(82);
const v90 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(83);
const v91 = {};
FuzzerInjectionPoint(84);
v91.b = v91;
FuzzerInjectionPoint(85);
v91.set = f89;
FuzzerInjectionPoint(86);
const v93 = new Proxy(v90, v91);
FuzzerInjectionPoint(87);
let v94;
FuzzerInjectionPoint(88);
try { v94 = v93.pop(); } catch (e) {}
FuzzerInjectionPoint(89);
v94 ?? v94;
FuzzerInjectionPoint(90);
const v96 = new Int8Array(173);
FuzzerInjectionPoint(91);
const v97 = v96.lastIndexOf(753.8442648431521);
FuzzerInjectionPoint(92);
v97 - v97;