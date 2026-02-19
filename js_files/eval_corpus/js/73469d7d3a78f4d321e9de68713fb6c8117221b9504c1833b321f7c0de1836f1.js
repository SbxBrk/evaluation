
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return null;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C3 {

}
FuzzerInjectionPoint(6);
Uint16Array.from(Uint16Array);
FuzzerInjectionPoint(7);
class C6 {

}
FuzzerInjectionPoint(9);
class C7 extends C6 {

}
FuzzerInjectionPoint(11);
function f8(a9, a10) {
FuzzerInjectionPoint(12);
    const v11 = { e: C7 };
FuzzerInjectionPoint(13);
    const t12 = v11?.e;
FuzzerInjectionPoint(14);
    new t12();
FuzzerInjectionPoint(15);
    v11 ?? v11;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f8();
FuzzerInjectionPoint(18);
f8();
FuzzerInjectionPoint(19);
const v20 = [512,-9223372036854775808,1379133149,-44878,10,5,640593109,-57255];
FuzzerInjectionPoint(20);
const v21 = [15,967819094,64,3,56759,-4294967295,-1013955349,0];
FuzzerInjectionPoint(21);
[-16,-9223372036854775808,-65535,13,-6,-65535,-4294967297];
FuzzerInjectionPoint(22);
const v23 = [];
FuzzerInjectionPoint(23);
const v26 = {

    __proto__: v23,

    valueOf() {
FuzzerInjectionPoint(26);
        return this.includes();
FuzzerInjectionPoint(27);
    },

};
FuzzerInjectionPoint(29);
new Float32Array(4096);
FuzzerInjectionPoint(30);
const v31 = { f: -0.0 };
FuzzerInjectionPoint(31);
gc();
FuzzerInjectionPoint(32);
let v36 = 11;
FuzzerInjectionPoint(33);
Uint8Array.BYTES_PER_ELEMENT = Uint8Array;
FuzzerInjectionPoint(34);
new Uint8Array(v36);
FuzzerInjectionPoint(35);
function f40(a41) {
FuzzerInjectionPoint(36);
    function f42() {
FuzzerInjectionPoint(37);
        const v57 = {

            set e(a47) {
FuzzerInjectionPoint(39);
            },

        };
FuzzerInjectionPoint(41);
        v57.e;
FuzzerInjectionPoint(42);
        return v57;
FuzzerInjectionPoint(43);
    }
FuzzerInjectionPoint(44);
    const v59 = {};
FuzzerInjectionPoint(45);
    const v60 = v59.__lookupSetter__;
FuzzerInjectionPoint(46);
    try { v60(); } catch (e) {}
FuzzerInjectionPoint(47);
    v59.f = v59;
FuzzerInjectionPoint(48);
    const v62 = [1000.0,-1000.0];
FuzzerInjectionPoint(49);
    v62[1] = v62;
FuzzerInjectionPoint(50);
    Object.defineProperty(v62, "g", { writable: true, configurable: true, enumerable: true, value: v62 });
FuzzerInjectionPoint(51);
    %OptimizeFunctionOnNextCall(f40);
FuzzerInjectionPoint(52);
    class C63 {

    }
FuzzerInjectionPoint(54);
    try { new C63(); } catch (e) {}
FuzzerInjectionPoint(55);
    const t54 = -4294967295;
FuzzerInjectionPoint(56);
    t54[65536] = BigUint64Array;
FuzzerInjectionPoint(57);
}
FuzzerInjectionPoint(58);
new BigInt64Array(5);
FuzzerInjectionPoint(59);
new Uint32Array(2394);
FuzzerInjectionPoint(60);
const v72 = ([-47675,-64045,1376283592,4,2147483649,-65537,512,-16873,268435440,-2]).constructor;
FuzzerInjectionPoint(61);
function f73() {
FuzzerInjectionPoint(62);
    const v76 = {

        [v23]: -990375562,

        [f40]: f40,

        [v21]: -4294967295,

        b: v23,

        maxByteLength: v36,

        e: v72,

        257: Float32Array,

    };
FuzzerInjectionPoint(71);
    v76[257];
FuzzerInjectionPoint(72);
    v20[-2];
FuzzerInjectionPoint(73);
    v21[1073741823] = Float32Array;
FuzzerInjectionPoint(74);
    v20[1949] = Float32Array;
FuzzerInjectionPoint(75);
    let v81 = -2.0;
FuzzerInjectionPoint(76);
    ({"a":Float32Array,"b":v36,...v81} = Float32Array);
FuzzerInjectionPoint(77);
    const v84 = { d: -39898 };
FuzzerInjectionPoint(78);
    new BigUint64Array(257);
FuzzerInjectionPoint(79);
    new Uint8Array(1000);
FuzzerInjectionPoint(80);
    new BigInt64Array(7);
FuzzerInjectionPoint(81);
    function F92(a94, a95, a96) {
FuzzerInjectionPoint(82);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(83);
        a94[2] = a94;
FuzzerInjectionPoint(84);
    }
FuzzerInjectionPoint(85);
    new F92(f73);
FuzzerInjectionPoint(86);
}
FuzzerInjectionPoint(87);
f73();
FuzzerInjectionPoint(88);
BigUint64Array[1] = BigUint64Array;
FuzzerInjectionPoint(89);
("boolean").length;
FuzzerInjectionPoint(90);
delete C3[6];