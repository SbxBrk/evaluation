
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(68);
FuzzerInjectionPoint(2);
8 >>> 8;
FuzzerInjectionPoint(3);
const v6 = new BigUint64Array(8);
FuzzerInjectionPoint(4);
v6.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(5);
new Uint16Array(1554);
FuzzerInjectionPoint(6);
const v11 = [1554,v6,8];
FuzzerInjectionPoint(7);
v11[1];
FuzzerInjectionPoint(8);
const v13 = [8,BigUint64Array,v2];
FuzzerInjectionPoint(9);
v13[2] = v13;
FuzzerInjectionPoint(10);
const v14 = [v11,v13,1554,v11,v2];
FuzzerInjectionPoint(11);
const v18 = [0];
FuzzerInjectionPoint(12);
const v19 = v18?.reduceRight;
FuzzerInjectionPoint(13);
let v20;
FuzzerInjectionPoint(14);
try { v20 = new v19(-2147483649); } catch (e) {}
FuzzerInjectionPoint(15);
v20 ?? v20;
FuzzerInjectionPoint(16);
let v22;
FuzzerInjectionPoint(17);
try { v22 = v6.every(v18, v14); } catch (e) {}
FuzzerInjectionPoint(18);
const v23 = -2147483647 > v22;
FuzzerInjectionPoint(19);
const v26 = Int8Array.name;
FuzzerInjectionPoint(20);
try { v26.codePointAt(v26); } catch (e) {}
FuzzerInjectionPoint(21);
const v28 = new Int8Array(7);
FuzzerInjectionPoint(22);
try { v28.entries(); } catch (e) {}
FuzzerInjectionPoint(23);
Uint32Array.length = Uint32Array;
FuzzerInjectionPoint(24);
let v32;
FuzzerInjectionPoint(25);
try { v32 = new Uint32Array(v23, Uint32Array, 1554); } catch (e) {}
FuzzerInjectionPoint(26);
try { v32.entries(); } catch (e) {}
FuzzerInjectionPoint(27);
const v34 = new Uint32Array(3785);
FuzzerInjectionPoint(28);
try { v34.lastIndexOf(v34); } catch (e) {}
FuzzerInjectionPoint(29);
Uint8Array.BYTES_PER_ELEMENT = Uint8Array;
FuzzerInjectionPoint(30);
Uint8Array.prototype = Uint8Array;
FuzzerInjectionPoint(31);
new Uint8Array(11);
FuzzerInjectionPoint(32);
class C39 {

    static {
FuzzerInjectionPoint(34);
        const v41 = v18.__proto__;
FuzzerInjectionPoint(35);
        try { v41.findLastIndex(v41); } catch (e) {}
FuzzerInjectionPoint(36);
        const v43 = v41?.every;
FuzzerInjectionPoint(37);
        let v44;
FuzzerInjectionPoint(38);
        try { v44 = new v43(v41); } catch (e) {}
FuzzerInjectionPoint(39);
        v44 ?? v44;
FuzzerInjectionPoint(40);
        let v46;
FuzzerInjectionPoint(41);
        try { v46 = v41.reduce(v41); } catch (e) {}
FuzzerInjectionPoint(42);
        const v47 = v46 ?? v46;
FuzzerInjectionPoint(43);
        v47 ?? v47;
FuzzerInjectionPoint(44);
    }

}
FuzzerInjectionPoint(46);
let v49;
FuzzerInjectionPoint(47);
try { v49 = new C39(); } catch (e) {}
FuzzerInjectionPoint(48);
const v50 = v49?.constructor;
FuzzerInjectionPoint(49);
try { new v50(); } catch (e) {}