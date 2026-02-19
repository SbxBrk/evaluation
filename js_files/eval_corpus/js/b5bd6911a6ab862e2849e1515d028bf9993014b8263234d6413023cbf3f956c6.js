
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float32Array(Float32Array, Float32Array, Float32Array);
FuzzerInjectionPoint(2);
let v7 = 1172;
FuzzerInjectionPoint(3);
v7--;
FuzzerInjectionPoint(4);
let v10 = 0;
FuzzerInjectionPoint(5);
v10--;
FuzzerInjectionPoint(6);
function f12(a13, a14, a15) {
FuzzerInjectionPoint(7);
    -a14;
FuzzerInjectionPoint(8);
    ~a15;
FuzzerInjectionPoint(9);
    try { a13(v7, v7); } catch (e) {}
FuzzerInjectionPoint(10);
    a14 & a14;
FuzzerInjectionPoint(11);
    const v27 = {

        p(a21, a22) {
FuzzerInjectionPoint(13);
        },

        f: v10,

        [4]: a13,

        __proto__: BigInt64Array,

        d: 85,

        h: v1,

        set b(a24) {
FuzzerInjectionPoint(20);
            super[a24] = this;
FuzzerInjectionPoint(21);
        },

        10000: 85,

        10: v7,

        [v10]: 257,

        maxByteLength: 85,

        8: v7,

        [9007199254740991](a26) {
FuzzerInjectionPoint(28);
        },

        type: "name",

        a: v1,

        10000: BigInt64Array,

        maxByteLength: 4,

    };
FuzzerInjectionPoint(34);
    let v28;
FuzzerInjectionPoint(35);
    try { v28 = v27.includes(); } catch (e) {}
FuzzerInjectionPoint(36);
    const v29 = v28 ?? v28;
FuzzerInjectionPoint(37);
    const v30 = v29 ?? v29;
FuzzerInjectionPoint(38);
    v30 ?? v30;
FuzzerInjectionPoint(39);
    const v35 = new WeakMap();
FuzzerInjectionPoint(40);
    let v36;
FuzzerInjectionPoint(41);
    try { v36 = v35.delete(a13); } catch (e) {}
FuzzerInjectionPoint(42);
    class C37 {

        268435440 = v36;

        static #h = WeakMap;

        set h(a39) {
FuzzerInjectionPoint(46);
        }

        static ["POSITIVE_INFINITY"] = "l9id";

        static [WeakMap] = v35;

        static ["l9id"] = WeakMap;

    }
FuzzerInjectionPoint(51);
    return "l9id";
FuzzerInjectionPoint(52);
}
FuzzerInjectionPoint(53);
f12();
FuzzerInjectionPoint(54);
f12();
FuzzerInjectionPoint(55);
%OptimizeFunctionOnNextCall(f12);
FuzzerInjectionPoint(56);
f12();