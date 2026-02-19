
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new BigUint64Array(4);
FuzzerInjectionPoint(2);
Uint16Array.prototype = Uint16Array;
FuzzerInjectionPoint(3);
const v8 = new Uint16Array();
FuzzerInjectionPoint(4);
const v9 = v8?.constructor;
FuzzerInjectionPoint(5);
try { new v9(4, Uint16Array, Uint16Array); } catch (e) {}
FuzzerInjectionPoint(6);
const v13 = new BigUint64Array(149);
FuzzerInjectionPoint(7);
const v16 = new Uint8Array(3118);
FuzzerInjectionPoint(8);
257 >> 257;
FuzzerInjectionPoint(9);
Uint8ClampedArray.d = Uint8ClampedArray;
FuzzerInjectionPoint(10);
Uint8ClampedArray.d = Uint8ClampedArray;
FuzzerInjectionPoint(11);
const v20 = new Uint8ClampedArray(257);
FuzzerInjectionPoint(12);
try { v20.filter(-268435456n); } catch (e) {}
FuzzerInjectionPoint(13);
function F23(a25, a26, a27, a28) {
FuzzerInjectionPoint(14);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(15);
    const v29 = this?.constructor;
FuzzerInjectionPoint(16);
    try { new v29(a25, 257, 257, 257); } catch (e) {}
FuzzerInjectionPoint(17);
    a26 + a26;
FuzzerInjectionPoint(18);
    a27 == a27;
FuzzerInjectionPoint(19);
    a28 / a28;
FuzzerInjectionPoint(20);
    let v34 = a26--;
FuzzerInjectionPoint(21);
    v34--;
FuzzerInjectionPoint(22);
    a27 >>> a27;
FuzzerInjectionPoint(23);
    a28 | a28;
FuzzerInjectionPoint(24);
    this.a = 1;
FuzzerInjectionPoint(25);
    this.e = v16;
FuzzerInjectionPoint(26);
    this.g = a26;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
F23.caller = F23;
FuzzerInjectionPoint(29);
const v38 = F23.apply;
FuzzerInjectionPoint(30);
let v39;
FuzzerInjectionPoint(31);
try { v39 = v38(F23, 4, F23); } catch (e) {}
FuzzerInjectionPoint(32);
new F23(1, 1, 3118, 3118);
FuzzerInjectionPoint(33);
const v41 = new F23(257, 1, 257, 257, v13, v39);
FuzzerInjectionPoint(34);
v41.a = v41;
FuzzerInjectionPoint(35);
let v42 = 549187200;
FuzzerInjectionPoint(36);
v42--;
FuzzerInjectionPoint(37);
v42 << v42;
FuzzerInjectionPoint(38);
512 & 512;
FuzzerInjectionPoint(39);
Array.name = Array;
FuzzerInjectionPoint(40);
try { Array(Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(41);
const v50 = Array();
FuzzerInjectionPoint(42);
v50[40] = v50;
FuzzerInjectionPoint(43);
[-1000000000000.0,2.0,-1e-15,-5.0050640670918645];
FuzzerInjectionPoint(44);
const v52 = [-907597.2498373112,-9.703939090071838,6.341189189672434e+307,-1.0154110085864424e+308,5.0];
FuzzerInjectionPoint(45);
function f53(a54) {
FuzzerInjectionPoint(46);
    new BigUint64Array(a54, a54, 4);
FuzzerInjectionPoint(47);
    new Uint8Array(2313);
FuzzerInjectionPoint(48);
    new Uint8Array(4096);
FuzzerInjectionPoint(49);
}
FuzzerInjectionPoint(50);
v52.constructor = f53;
FuzzerInjectionPoint(51);
try { v52.slice(); } catch (e) {}
FuzzerInjectionPoint(52);
const v65 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(53);
function f66(a67, a68) {
FuzzerInjectionPoint(54);
    const v69 = { [v50]: v65, ...v65 };
FuzzerInjectionPoint(55);
    return v52;
FuzzerInjectionPoint(56);
}
FuzzerInjectionPoint(57);