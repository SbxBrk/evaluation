
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [9007199254740991,-11,-11,-155482103,-11];
FuzzerInjectionPoint(2);
const v4 = [-11,-11];
FuzzerInjectionPoint(3);
try { v4.toString(); } catch (e) {}
FuzzerInjectionPoint(4);
v4[1] = v4;
FuzzerInjectionPoint(5);
[v4,v3,-11];
FuzzerInjectionPoint(6);
const v10 = [-486817.5805901618,0.20340226743435308,5.0,2.2250738585072014e-308,1000000.0];
FuzzerInjectionPoint(7);
const v11 = v10[4];
FuzzerInjectionPoint(8);
const v12 = v10?.flatMap;
FuzzerInjectionPoint(9);
try { new v12(-347255819); } catch (e) {}
FuzzerInjectionPoint(10);
const v14 = [2.220446049250313e-16,-4.0,1000000000.0,140.87970149730995,412.0040667062758,4.0,-108.9135621945137,-1.5645345025673247];
FuzzerInjectionPoint(11);
const v15 = [0.8055844466669667,-769.3646135192471,679.5056154917615,-2.2250738585072014e-308,1000000000.0,1000.0,1000000000000.0];
FuzzerInjectionPoint(12);
let v16;
FuzzerInjectionPoint(13);
try { v16 = v15.findLast(v10); } catch (e) {}
FuzzerInjectionPoint(14);
const v17 = v16 ?? v16;
FuzzerInjectionPoint(15);
let v18 = 536870888n;
FuzzerInjectionPoint(16);
v18++;
FuzzerInjectionPoint(17);
const v20 = v18 + v18;
FuzzerInjectionPoint(18);
v20 % v20;
FuzzerInjectionPoint(19);
v20 ^ v20;
FuzzerInjectionPoint(20);
Float32Array.d = 3354 >> 3354;
FuzzerInjectionPoint(21);
Float32Array.d = Float32Array;
FuzzerInjectionPoint(22);
try { new Float32Array(v18, 3354, 3354); } catch (e) {}
FuzzerInjectionPoint(23);
const v29 = new Float32Array();
FuzzerInjectionPoint(24);
const v31 = new BigUint64Array();
FuzzerInjectionPoint(25);
function f32() {
FuzzerInjectionPoint(26);
    v14 <= v20;
FuzzerInjectionPoint(27);
    let v34;
FuzzerInjectionPoint(28);
    try { v34 = v17(v11, 7n); } catch (e) {}
FuzzerInjectionPoint(29);
    return v34;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
v31.constructor = f32;
FuzzerInjectionPoint(32);
let v35;
FuzzerInjectionPoint(33);
try { v35 = v31.entries(); } catch (e) {}
FuzzerInjectionPoint(34);
try { v35.toArray(); } catch (e) {}
FuzzerInjectionPoint(35);
let v37;
FuzzerInjectionPoint(36);
try { v37 = v31.copyWithin(BigUint64Array, v15); } catch (e) {}
FuzzerInjectionPoint(37);
const v38 = v37?.constructor;
FuzzerInjectionPoint(38);
v38.toString = f32;
FuzzerInjectionPoint(39);
let v39;
FuzzerInjectionPoint(40);
try { v39 = new v38(v29, v37, v37); } catch (e) {}
FuzzerInjectionPoint(41);
v39 ?? v39;
FuzzerInjectionPoint(42);
const v42 = -50997 - -50997;
FuzzerInjectionPoint(43);
v42 + v42;
FuzzerInjectionPoint(44);
function f44() {
FuzzerInjectionPoint(45);
    function f45(a46) {
FuzzerInjectionPoint(46);
        return a46;
FuzzerInjectionPoint(47);
    }
FuzzerInjectionPoint(48);
    function f47() {
FuzzerInjectionPoint(49);
        return f32;
FuzzerInjectionPoint(50);
    }
FuzzerInjectionPoint(51);
    function f48(a49) {
FuzzerInjectionPoint(52);
        BigUint64Array[Symbol] = BigUint64Array;
FuzzerInjectionPoint(53);
        [BigUint64Array];
FuzzerInjectionPoint(54);
    }
FuzzerInjectionPoint(55);
    Object.defineProperty(f45, Symbol.toPrimitive, { get: f47, set: f48 });
FuzzerInjectionPoint(56);
    f45.length = f45;
FuzzerInjectionPoint(57);
    const v55 = f45.toString();
FuzzerInjectionPoint(58);
    try { v55.indexOf(BigUint64Array); } catch (e) {}
FuzzerInjectionPoint(59);
    const v57 = v55?.constructor;
FuzzerInjectionPoint(60);
    try { v57.toString(); } catch (e) {}
FuzzerInjectionPoint(61);
    let v59;
FuzzerInjectionPoint(62);
    try { v59 = new v57(v55); } catch (e) {}
FuzzerInjectionPoint(63);
    try { v59.anchor(v16); } catch (e) {}
FuzzerInjectionPoint(64);
    let v61;
FuzzerInjectionPoint(65);
    try { v61 = v55.replace(-155482103, Float32Array); } catch (e) {}
FuzzerInjectionPoint(66);
    let v62;
FuzzerInjectionPoint(67);
    try { v62 = v61.charAt(v61); } catch (e) {}
FuzzerInjectionPoint(68);
    try { v62.indexOf(v57); } catch (e) {}
FuzzerInjectionPoint(69);
    const v65 = f45 * 23588;
FuzzerInjectionPoint(70);
    const v66 = v65 & v65;
FuzzerInjectionPoint(71);
    v66 >>> v66;
FuzzerInjectionPoint(72);
    const v68 = v31.length;
FuzzerInjectionPoint(73);
    v68 >>> v68;
FuzzerInjectionPoint(74);
    const v70 = v68 - v68;
FuzzerInjectionPoint(75);
    v70 / v70;
FuzzerInjectionPoint(76);
    const v72 = v29.copyWithin(-50997, 3354, v68);
FuzzerInjectionPoint(77);
    try { v72.sort(v68); } catch (e) {}
FuzzerInjectionPoint(78);
    return 23588;
FuzzerInjectionPoint(79);
}
FuzzerInjectionPoint(80);
try { f44(); } catch (e) {}
FuzzerInjectionPoint(81);
f44();
FuzzerInjectionPoint(82);
const v76 = f44();
FuzzerInjectionPoint(83);
v76 | v76;
FuzzerInjectionPoint(84);
%OptimizeMaglevOnNextCall(f44);
FuzzerInjectionPoint(85);
f44();
FuzzerInjectionPoint(86);