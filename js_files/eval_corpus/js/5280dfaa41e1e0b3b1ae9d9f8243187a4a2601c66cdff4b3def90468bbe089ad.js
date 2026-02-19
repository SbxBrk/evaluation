
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float32Array();
FuzzerInjectionPoint(2);
const v2 = [v1];
FuzzerInjectionPoint(3);
let v11 = 0;
FuzzerInjectionPoint(4);
v11--;
FuzzerInjectionPoint(5);
function f13(a14, a15, a16) {
FuzzerInjectionPoint(6);
    try { a14(1172, 1172, f13); } catch (e) {}
FuzzerInjectionPoint(7);
    a15 & a15;
FuzzerInjectionPoint(8);
    const v29 = {

        [a14](a20, a21) {
FuzzerInjectionPoint(10);
        },

        p(a23, a24) {
FuzzerInjectionPoint(12);
            return v1;
FuzzerInjectionPoint(13);
        },

        f: v11,

        [4]: a14,

        __proto__: BigInt64Array,

        d: 85,

        h: v1,

        set b(a26) {
FuzzerInjectionPoint(20);
            super[a26] = this;
FuzzerInjectionPoint(21);
        },

        10000: 85,

        10: 1172,

        [v11]: 257,

        maxByteLength: 85,

        8: 1172,

        [9007199254740991](a28) {
FuzzerInjectionPoint(28);
        },

        type: "name",

        a: v2,

        10000: BigInt64Array,

        maxByteLength: 4,

    };
FuzzerInjectionPoint(34);
    let v30;
FuzzerInjectionPoint(35);
    try { v30 = v29.includes(); } catch (e) {}
FuzzerInjectionPoint(36);
    v30 ?? v30;
FuzzerInjectionPoint(37);
    const v35 = new WeakMap();
FuzzerInjectionPoint(38);
    let v36;
FuzzerInjectionPoint(39);
    try { v36 = v35.delete(a14); } catch (e) {}
FuzzerInjectionPoint(40);
    class C37 {

        268435440 = v36;

        static #h = WeakMap;

        set h(a39) {
FuzzerInjectionPoint(44);
        }

        static ["POSITIVE_INFINITY"] = "l9id";

        static [WeakMap] = v35;

        static ["l9id"] = WeakMap;

    }
FuzzerInjectionPoint(49);
    v30 ?? v30;
FuzzerInjectionPoint(50);
    return a14;
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
f13(Float32Array, 9007199254740991, 257);
FuzzerInjectionPoint(53);
f13(BigUint64Array);
FuzzerInjectionPoint(54);
%OptimizeFunctionOnNextCall(f13);
FuzzerInjectionPoint(55);
f13();