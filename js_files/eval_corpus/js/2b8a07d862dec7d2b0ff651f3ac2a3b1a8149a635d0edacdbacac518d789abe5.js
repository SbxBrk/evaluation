
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static b = "Ye2";

    static {
FuzzerInjectionPoint(4);
        try { this.apply(this, "Ye2"); } catch (e) {}
FuzzerInjectionPoint(5);
        function f6(a7) {
FuzzerInjectionPoint(6);
            a7[1];
FuzzerInjectionPoint(7);
            try { a7.localeCompare(f6); } catch (e) {}
FuzzerInjectionPoint(8);
            let v10;
FuzzerInjectionPoint(9);
            try { v10 = a7.valueOf(); } catch (e) {}
FuzzerInjectionPoint(10);
            try { v10.link(1000000.0); } catch (e) {}
FuzzerInjectionPoint(11);
            DataView = 1000000000000.0;
FuzzerInjectionPoint(12);
            return "Ye2";
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        const v13 = f6("Ye2");
FuzzerInjectionPoint(15);
        try { v13.small(); } catch (e) {}
FuzzerInjectionPoint(16);
    }

    static #b = "Ye2";

    static #g;

    #f;

}
FuzzerInjectionPoint(21);
let v15;
FuzzerInjectionPoint(22);
try { v15 = C3.bind(1000000000000.0); } catch (e) {}
FuzzerInjectionPoint(23);
v15.e = v15;
FuzzerInjectionPoint(24);
const v16 = new C3();
FuzzerInjectionPoint(25);
const v17 = v16?.constructor;
FuzzerInjectionPoint(26);
try { new v17(); } catch (e) {}
FuzzerInjectionPoint(27);
const v19 = v16?.__lookupGetter__;
FuzzerInjectionPoint(28);
let v20;
FuzzerInjectionPoint(29);
try { v20 = new v19(C3); } catch (e) {}
FuzzerInjectionPoint(30);
v20 ?? v20;
FuzzerInjectionPoint(31);
new C3();
FuzzerInjectionPoint(32);
const v23 = new C3();
FuzzerInjectionPoint(33);
try { v23.propertyIsEnumerable(1000000000000.0); } catch (e) {}
FuzzerInjectionPoint(34);
const v25 = v23?.__defineGetter__;
FuzzerInjectionPoint(35);
v25.length = v25;
FuzzerInjectionPoint(36);
let v26;
FuzzerInjectionPoint(37);
try { v26 = new v25(1000000000000.0, C3); } catch (e) {}
FuzzerInjectionPoint(38);
v26 ?? v26;
FuzzerInjectionPoint(39);
let v28;
FuzzerInjectionPoint(40);
try { v28 = v23.toString(); } catch (e) {}
FuzzerInjectionPoint(41);
let v29;
FuzzerInjectionPoint(42);
try { v29 = v28.codePointAt(1000000000000.0); } catch (e) {}
FuzzerInjectionPoint(43);
const v31 = 0.16096396259442836 & 0.16096396259442836;
FuzzerInjectionPoint(44);
v31 | v31;
FuzzerInjectionPoint(45);
let v34 = 257;
FuzzerInjectionPoint(46);
v34--;
FuzzerInjectionPoint(47);
65537 - 65537;
FuzzerInjectionPoint(48);
const v39 = 13261n % 13261n;
FuzzerInjectionPoint(49);
v39 << v39;
FuzzerInjectionPoint(50);
const v41 = ~13261n;
FuzzerInjectionPoint(51);
const v42 = v41 == v41;
FuzzerInjectionPoint(52);
58320n ^ 58320n;
FuzzerInjectionPoint(53);
const v46 = /(\p{gc=Nd}\P{Any}a?f?)/mudsg;
FuzzerInjectionPoint(54);
v46.lastIndex = v46;
FuzzerInjectionPoint(55);
3542 + 3542;
FuzzerInjectionPoint(56);
Int8Array.BYTES_PER_ELEMENT = Int8Array;
FuzzerInjectionPoint(57);
try { new Int8Array(1000000.0, 0.8161484232960621, -7n); } catch (e) {}
FuzzerInjectionPoint(58);
Float64Array.name;
FuzzerInjectionPoint(59);
const v55 = ~581;
FuzzerInjectionPoint(60);
v55 ^ v55;
FuzzerInjectionPoint(61);
let v58;
FuzzerInjectionPoint(62);
try { v58 = new Uint16Array(1000000000000.0, Float64Array, Uint16Array); } catch (e) {}
FuzzerInjectionPoint(63);
v58 ?? v58;
FuzzerInjectionPoint(64);
function f60(a61, a62) {
FuzzerInjectionPoint(65);
    a61 / a61;
FuzzerInjectionPoint(66);
    Array.e = Array;
FuzzerInjectionPoint(67);
    const v65 = Array(581);
FuzzerInjectionPoint(68);
    let v66;
FuzzerInjectionPoint(69);
    try { v66 = v65.flatMap(v55); } catch (e) {}
FuzzerInjectionPoint(70);
    v66 ?? v66;
FuzzerInjectionPoint(71);
    const v68 = v65.constructor(13261n);
FuzzerInjectionPoint(72);
    try { v68.flatMap(v68); } catch (e) {}
FuzzerInjectionPoint(73);
    try { v68.toString(); } catch (e) {}
FuzzerInjectionPoint(74);
    return v68;
FuzzerInjectionPoint(75);
}
FuzzerInjectionPoint(76);
f60.length;
FuzzerInjectionPoint(77);
const v72 = f60.prototype;
FuzzerInjectionPoint(78);
let v73;
FuzzerInjectionPoint(79);
try { v73 = v72.constructor(1000000000000.0, v46); } catch (e) {}
FuzzerInjectionPoint(80);
v73[0];
FuzzerInjectionPoint(81);
const v75 = v73[0];
FuzzerInjectionPoint(82);
v75 > v75;
FuzzerInjectionPoint(83);
const v77 = v72.constructor(255);
FuzzerInjectionPoint(84);
try { v77.every(v72); } catch (e) {}
FuzzerInjectionPoint(85);
WeakSet.name = WeakSet;
FuzzerInjectionPoint(86);
const v80 = f60();
FuzzerInjectionPoint(87);
let v81;
FuzzerInjectionPoint(88);
try { v81 = v80.keys(); } catch (e) {}
FuzzerInjectionPoint(89);
try { v81.reduce(v42); } catch (e) {}
FuzzerInjectionPoint(90);
%OptimizeMaglevOnNextCall(f60);
FuzzerInjectionPoint(91);
const v83 = f60(581, f60);
FuzzerInjectionPoint(92);
const v84 = v83?.unshift;
FuzzerInjectionPoint(93);
try { new v84(v29); } catch (e) {}
FuzzerInjectionPoint(94);
let v86;
FuzzerInjectionPoint(95);
try { v86 = v83.lastIndexOf(v34); } catch (e) {}
FuzzerInjectionPoint(96);
v86 === v86;
FuzzerInjectionPoint(97);
const v88 = v86 <= v86;
FuzzerInjectionPoint(98);
v88 || v88;