
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Array(2156);
FuzzerInjectionPoint(2);
v2[1018] = 2156;
FuzzerInjectionPoint(3);
let v4;
FuzzerInjectionPoint(4);
try { v4 = Map.apply(Map, v2); } catch (e) {}
FuzzerInjectionPoint(5);
const v5 = new Map();
FuzzerInjectionPoint(6);
class C6 {

    static {
FuzzerInjectionPoint(8);
        try {
FuzzerInjectionPoint(9);
            const v8 = new Map(v5);
FuzzerInjectionPoint(10);
            try { v8.values(); } catch (e) {}
FuzzerInjectionPoint(11);
        } catch(e10) {
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        function f11() {
FuzzerInjectionPoint(14);
            return Map;
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
    }

    #b;

    static 3693;

    #e = Array;

    static 1244;

}
FuzzerInjectionPoint(22);
const v12 = new C6();
FuzzerInjectionPoint(23);
const v13 = v12?.__defineGetter__;
FuzzerInjectionPoint(24);
try { new v13(v2, v2); } catch (e) {}
FuzzerInjectionPoint(25);
const v15 = new C6();
FuzzerInjectionPoint(26);
function f16() {
FuzzerInjectionPoint(27);
    new Uint8ClampedArray(0);
FuzzerInjectionPoint(28);
    new Int32Array(2306);
FuzzerInjectionPoint(29);
    const v25 = new Float64Array(7);
FuzzerInjectionPoint(30);
    return v25;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
v15.constructor = f16;
FuzzerInjectionPoint(33);
const v26 = v15?.constructor;
FuzzerInjectionPoint(34);
function f27(a28) {
FuzzerInjectionPoint(35);
    const v31 = new Float64Array(2156);
FuzzerInjectionPoint(36);
    for (const v32 in v31) {
FuzzerInjectionPoint(37);
        v31[1000 ** v32];
FuzzerInjectionPoint(38);
    }
FuzzerInjectionPoint(39);
    return v4;
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
v26[Symbol.toPrimitive] = f27;
FuzzerInjectionPoint(42);
try { new v26(); } catch (e) {}
FuzzerInjectionPoint(43);
const v38 = new C6();
FuzzerInjectionPoint(44);
try { v38.propertyIsEnumerable(C6); } catch (e) {}
FuzzerInjectionPoint(45);
[-1073741824,-43048495,-65537,-13257,-10,536870887,1385378486,-252890731];
FuzzerInjectionPoint(46);
[-4966,-5444,127,1212876373,-13];
FuzzerInjectionPoint(47);
[63079,127,-1705088230,-542935654,-52777,-9,9007199254740992];
FuzzerInjectionPoint(48);
1e-15 + 1e-15;
FuzzerInjectionPoint(49);
1000.0 + 1000.0;
FuzzerInjectionPoint(50);
const v52 = new SharedArrayBuffer(41, { maxByteLength: 3270 });
FuzzerInjectionPoint(51);
v52.byteLength = v52;
FuzzerInjectionPoint(52);
const v54 = new Uint32Array(v52);
FuzzerInjectionPoint(53);
v54.includes(3270);