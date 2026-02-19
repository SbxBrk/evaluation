
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = new F0();

const v3 = new F0();
FuzzerInjectionPoint(6);
const v4 = new F0();
FuzzerInjectionPoint(7);
const v5 = v4?.constructor;
FuzzerInjectionPoint(8);
try { v5(F0); } catch (e) {}
FuzzerInjectionPoint(9);
const v7 = [194.51384385818892];
FuzzerInjectionPoint(10);
Array();
FuzzerInjectionPoint(11);
const v12 = new Int8Array(488);
FuzzerInjectionPoint(12);
v12.lastIndexOf(v12, 488);
FuzzerInjectionPoint(13);
const v15 = new Int16Array(v7);
FuzzerInjectionPoint(14);
try { v15.slice(v2, F0); } catch (e) {}
FuzzerInjectionPoint(15);
const v18 = Uint32Array.constructor;
FuzzerInjectionPoint(16);
v18();
FuzzerInjectionPoint(17);
[1000,1260167810,31828];
FuzzerInjectionPoint(18);
const v21 = [11,610054375,-4294967297,2147483647,-3,65537,-2147483647];

const v22 = [-741408384,127,6,10000,-14,4294967296,2147483647,-8416,10];
FuzzerInjectionPoint(20);
class C23 extends F0 {

    [-2] = v22;

    static #o(a25, a26, a27, a28) {
FuzzerInjectionPoint(23);
        a28(a26, v22, v2);
FuzzerInjectionPoint(24);
        v21.keys();
FuzzerInjectionPoint(25);
    }

}

C23.prototype = C23;
FuzzerInjectionPoint(28);
const v31 = new C23();
FuzzerInjectionPoint(29);
v31.e = v31;
FuzzerInjectionPoint(30);
new C23();
FuzzerInjectionPoint(31);
const v33 = new C23();

let v34 = 3127;

v34--;
FuzzerInjectionPoint(34);
const v36 = new Uint32Array(v34);
FuzzerInjectionPoint(35);
function f38() {
FuzzerInjectionPoint(36);
    return v36;
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
const v39 = f38.bind;
FuzzerInjectionPoint(39);
try { v39(v33); } catch (e) {}
FuzzerInjectionPoint(40);
Math.LN2 = Math;
FuzzerInjectionPoint(41);
Math.sqrt(Uint32Array);
FuzzerInjectionPoint(42);
const v45 = new Uint32Array(f38(), 2455, f38());
FuzzerInjectionPoint(43);
const v46 = v45?.constructor;
FuzzerInjectionPoint(44);
try { v46(Uint32Array, Uint32Array, v3); } catch (e) {}
FuzzerInjectionPoint(45);
class C49 {

    #n(a51, a52) {
FuzzerInjectionPoint(47);
        Int8Array();
FuzzerInjectionPoint(48);
        Float32Array();
FuzzerInjectionPoint(49);
        Uint8Array();
FuzzerInjectionPoint(50);
    }

}

try { C49.propertyIsEnumerable(v4); } catch (e) {}
FuzzerInjectionPoint(53);
const v59 = new C49();
FuzzerInjectionPoint(54);
try { v59.propertyIsEnumerable(v18); } catch (e) {}
FuzzerInjectionPoint(55);
const v61 = new C49();
FuzzerInjectionPoint(56);
try { v61.propertyIsEnumerable("KpsDv"); } catch (e) {}
FuzzerInjectionPoint(57);
const v63 = new C49();
FuzzerInjectionPoint(58);
const v64 = v63?.constructor;
FuzzerInjectionPoint(59);
try { v64(); } catch (e) {}
FuzzerInjectionPoint(60);
const v66 = [0.0467899275883934,-1000000000000.0];
FuzzerInjectionPoint(61);
const v67 = [Infinity];
FuzzerInjectionPoint(62);
try { v67.flat(); } catch (e) {}
FuzzerInjectionPoint(63);
[194.51384385818892];
FuzzerInjectionPoint(64);
try { ("padEnd").toUpperCase(); } catch (e) {}
FuzzerInjectionPoint(65);
class C72 {

}
FuzzerInjectionPoint(67);
try { BigUint64Array.filter(v66); } catch (e) {}