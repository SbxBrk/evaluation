
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v3 = new Uint8ClampedArray(1125);
FuzzerInjectionPoint(3);
const v6 = new BigUint64Array(64);
FuzzerInjectionPoint(4);
const v9 = new Int16Array(16);
FuzzerInjectionPoint(5);
function f10(a11, a12) {
FuzzerInjectionPoint(6);
    a11 != a11;
FuzzerInjectionPoint(7);
    const v14 = {

        2: a11,

        c: v6,

        14: a11,

        f: v6,

        __proto__: v9,

        a: v3,

        d: v9,

        ...v9,

        b: BigUint64Array,

        ...v0,

        h: a11,

    };
FuzzerInjectionPoint(20);
    return v14;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
const v15 = f10(64, 16);
FuzzerInjectionPoint(23);
try { v15.every(v6); } catch (e) {}
FuzzerInjectionPoint(24);
f10(16, 64);
FuzzerInjectionPoint(25);
const v18 = f10(1125, 1125);
FuzzerInjectionPoint(26);
v18[9] = v18;
FuzzerInjectionPoint(27);
const v19 = [];
FuzzerInjectionPoint(28);
const v23 = [-268435456,35055,-4294967297,561981768,-21132,-1];
FuzzerInjectionPoint(29);
v23[5] = v23;
FuzzerInjectionPoint(30);
const v24 = [16,-9007199254740991,268435440,-43214,1751605062];
FuzzerInjectionPoint(31);
const v25 = [-10897,4294967296,255,-36080,1,9,-1024];
FuzzerInjectionPoint(32);
try { v25.reduceRight(v6); } catch (e) {}
FuzzerInjectionPoint(33);
v19[2] /= v19;
FuzzerInjectionPoint(34);
v23[1];
FuzzerInjectionPoint(35);
v24[1073741825] = -576n;
FuzzerInjectionPoint(36);
%VerifyType(v23);
FuzzerInjectionPoint(37);
13 | 13;
FuzzerInjectionPoint(38);
try { BigUint64Array.from(2147483648n); } catch (e) {}
FuzzerInjectionPoint(39);
delete v24.length;
FuzzerInjectionPoint(40);
let v38;
FuzzerInjectionPoint(41);
try { v38 = v25.map(); } catch (e) {}
FuzzerInjectionPoint(42);
v38 ?? v38;
FuzzerInjectionPoint(43);
try {
FuzzerInjectionPoint(44);
    const v40 = v25.entries();
FuzzerInjectionPoint(45);
    try { v40.reduce(BigUint64Array); } catch (e) {}
FuzzerInjectionPoint(46);
} catch(e42) {
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
new BigInt64Array();
FuzzerInjectionPoint(49);
new BigInt64Array();
FuzzerInjectionPoint(50);
function f47() {
FuzzerInjectionPoint(51);
    return Uint8ClampedArray;
FuzzerInjectionPoint(52);
}
FuzzerInjectionPoint(53);
try { f47.bind(Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(54);
const v49 = [f47];
FuzzerInjectionPoint(55);
v49[0] = v49;
FuzzerInjectionPoint(56);
15315n + 2147483648n;
FuzzerInjectionPoint(57);
`4294967295${647512162n}1073741824${f47}bdP${1434125896n}d${v23}arguments`;
FuzzerInjectionPoint(58);
try {
FuzzerInjectionPoint(59);
} catch(e52) {
FuzzerInjectionPoint(60);
}
FuzzerInjectionPoint(61);
const v56 = { execution: "async", type: "minor" };
FuzzerInjectionPoint(62);
for (let v57 = 0; v57 < 5; v57++) {
FuzzerInjectionPoint(63);
}
FuzzerInjectionPoint(64);
gc(v56);
FuzzerInjectionPoint(65);
const v60 = constructor();
FuzzerInjectionPoint(66);
const v61 = v60?.Float16Array;
FuzzerInjectionPoint(67);
try { new v61(v9, v25, v25); } catch (e) {}
FuzzerInjectionPoint(68);
const v63 = v60.constructor();
FuzzerInjectionPoint(69);
try { v63.load(); } catch (e) {}