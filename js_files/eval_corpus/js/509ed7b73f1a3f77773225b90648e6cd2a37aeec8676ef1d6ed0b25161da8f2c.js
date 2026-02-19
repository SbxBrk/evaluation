
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v4 = { h: 4096, g: "function", 127: "function" };
FuzzerInjectionPoint(3);
    try { v4(); } catch (e) {}
FuzzerInjectionPoint(4);
    return v4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f0();
FuzzerInjectionPoint(7);
f0();
FuzzerInjectionPoint(8);
new Map();
FuzzerInjectionPoint(9);
const v11 = /ab|c4Qfoo|(bar|baz)|quux+/dsgy;
FuzzerInjectionPoint(10);
/Mfa\nb\bc/usgiy;
FuzzerInjectionPoint(11);
try { BigUint64Array(); } catch (e) {}
FuzzerInjectionPoint(12);
new BigUint64Array();
FuzzerInjectionPoint(13);
const v18 = 6 - 6;
FuzzerInjectionPoint(14);
v18 + v18;
FuzzerInjectionPoint(15);
let v21 = 5;
FuzzerInjectionPoint(16);
const v23 = [4096,4294967296,536870889,31547,-1958638993,536870912,-2147483647,-3293,268435441,512];
FuzzerInjectionPoint(17);
function f24(a25, a26) {
FuzzerInjectionPoint(18);
    v11[2147483649] &&= 1.7976931348623157e+308;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
v23.constructor = f24;
FuzzerInjectionPoint(21);
[1073741825,-4,52784,65439];
FuzzerInjectionPoint(22);
const v28 = [-1024,298233538,-1333123232,-512625884];
FuzzerInjectionPoint(23);
try { v28.concat(); } catch (e) {}
FuzzerInjectionPoint(24);
let v30 = 9;
FuzzerInjectionPoint(25);
const v31 = v30--;
FuzzerInjectionPoint(26);
v31 >>> v31;
FuzzerInjectionPoint(27);
let v33 = 870912396;
FuzzerInjectionPoint(28);
15 >>> 15;
FuzzerInjectionPoint(29);
v33 = 6;
FuzzerInjectionPoint(30);
let v37 = 40473;
FuzzerInjectionPoint(31);
const v39 = v21--;
FuzzerInjectionPoint(32);
v39 + -478.4855787345434;
FuzzerInjectionPoint(33);
+v37;
FuzzerInjectionPoint(34);
const v42 = +v39;
FuzzerInjectionPoint(35);
v37--;
FuzzerInjectionPoint(36);
Math.fround();
FuzzerInjectionPoint(37);
Uint16Array >> v42;
FuzzerInjectionPoint(38);
v33[0] = v33;
FuzzerInjectionPoint(39);
v33 >>> v33;
FuzzerInjectionPoint(40);
v30 ?? v30;
FuzzerInjectionPoint(41);
function f51(a52) {
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
class C53 {

}
FuzzerInjectionPoint(45);
function f55() {
FuzzerInjectionPoint(46);
    const v56 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(47);
    for (let v57 = 0; v57 < 5; v57++) {
FuzzerInjectionPoint(48);
        let v59 = 16n >> 16n;
FuzzerInjectionPoint(49);
        const v60 = v59--;
FuzzerInjectionPoint(50);
        v60 * v60;
FuzzerInjectionPoint(51);
        const v62 = ("execution").anchor();
FuzzerInjectionPoint(52);
        v62[12];
FuzzerInjectionPoint(53);
        const v65 = v62.trimStart()?.trimRight;
FuzzerInjectionPoint(54);
        try { new v65(); } catch (e) {}
FuzzerInjectionPoint(55);
        v56[v57];
FuzzerInjectionPoint(56);
    }
FuzzerInjectionPoint(57);
}
FuzzerInjectionPoint(58);
f55();
FuzzerInjectionPoint(59);
f55();
FuzzerInjectionPoint(60);
%OptimizeMaglevOnNextCall(f55);
FuzzerInjectionPoint(61);
f55();
FuzzerInjectionPoint(62);
const v71 = {};
FuzzerInjectionPoint(63);
const v72 = {};
FuzzerInjectionPoint(64);
function F73() {
FuzzerInjectionPoint(65);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(66);
}
FuzzerInjectionPoint(67);
new F73();
FuzzerInjectionPoint(68);
new F73();
FuzzerInjectionPoint(69);
F73 ?? F73;