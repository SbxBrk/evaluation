
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v4 = new WebAssembly.Memory({ initial: 9, maximum: 14699, address: 'i32' });
FuzzerInjectionPoint(2);
try { v4.grow(); } catch (e) {}
FuzzerInjectionPoint(3);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(4);
    try { a10.type(); } catch (e) {}
FuzzerInjectionPoint(5);
    const v12 = a10++;
FuzzerInjectionPoint(6);
    v12 >>> v12;
FuzzerInjectionPoint(7);
    new Set();
FuzzerInjectionPoint(8);
    const v16 = [3.0,0.3833305046268378,5.0,538.6410799545085,1000000000.0,-1000000000000.0,0.42671610529362636];
FuzzerInjectionPoint(9);
    ([-0.0,-1000000000.0,-4.104578421082294,272697.5454249114,2.0,785016.518775908,0.8739663641742147,-1e-15,0.0])["unshift"](Float64Array, v16);
FuzzerInjectionPoint(10);
    const v20 = new Int8Array();
FuzzerInjectionPoint(11);
    v20.join();
FuzzerInjectionPoint(12);
    const v24 = constructor();
FuzzerInjectionPoint(13);
    v24.constructor = SyntaxError;
FuzzerInjectionPoint(14);
    constructor(v24);
FuzzerInjectionPoint(15);
    function f26(a27, a28, a29, a30) {
FuzzerInjectionPoint(16);
        a29.pop();
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    f26.length = f26;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f7("toString", undefined, v4);
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(22);
let v33 = 128;
FuzzerInjectionPoint(23);
const v34 = new Float64Array(v33);
FuzzerInjectionPoint(24);
try { new this(f7); } catch (e) {}
FuzzerInjectionPoint(25);
const v37 = this.console;
FuzzerInjectionPoint(26);
try { v37.profile(); } catch (e) {}
FuzzerInjectionPoint(27);
v37.profileEnd();
FuzzerInjectionPoint(28);
("pop")[1];
FuzzerInjectionPoint(29);
("bigint")[5];
FuzzerInjectionPoint(30);
let v44 = 2098;
FuzzerInjectionPoint(31);
v44--;
FuzzerInjectionPoint(32);
new BigUint64Array();
FuzzerInjectionPoint(33);
function f48() {
FuzzerInjectionPoint(34);
    const v50 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(35);
    for (let v51 = 0; v51 < 5; v51++) {
FuzzerInjectionPoint(36);
        v51 - v51;
FuzzerInjectionPoint(37);
        const v54 = ([v50,-163530867,v50]).pop();
FuzzerInjectionPoint(38);
        try { v54.findLastIndex(Float64Array); } catch (e) {}
FuzzerInjectionPoint(39);
    }
FuzzerInjectionPoint(40);
    return -163530867;
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
f48();
FuzzerInjectionPoint(43);
f48();
FuzzerInjectionPoint(44);
v34 === "bigint";
FuzzerInjectionPoint(45);
Int8Array.buffer &= 732;
FuzzerInjectionPoint(46);
v33 |= v33;
FuzzerInjectionPoint(47);
127 !== 127;
FuzzerInjectionPoint(48);
Int16Array.a = Int16Array;
FuzzerInjectionPoint(49);
const v62 = new Int16Array(127);
FuzzerInjectionPoint(50);
/abc?/musg;
FuzzerInjectionPoint(51);
173 >>> 173;
FuzzerInjectionPoint(52);
v62.length ||= -1000.0;
FuzzerInjectionPoint(53);
function f68() {
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
const v69 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(56);
const v70 = {};
FuzzerInjectionPoint(57);
v70.b = v70;
FuzzerInjectionPoint(58);
const v72 = new Proxy(v69, v70);
FuzzerInjectionPoint(59);
let v73;
FuzzerInjectionPoint(60);
try { v73 = v72.pop(); } catch (e) {}
FuzzerInjectionPoint(61);
v73 ?? v73;
FuzzerInjectionPoint(62);
const v75 = new Int8Array(173);
FuzzerInjectionPoint(63);
const v76 = v75.lastIndexOf(753.8442648431521);
FuzzerInjectionPoint(64);
v76 - v76;
FuzzerInjectionPoint(65);