
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = [0.47449828759740453];
FuzzerInjectionPoint(5);
const v2 = { __proto__: v1 };
FuzzerInjectionPoint(6);
function f13(a14, a15, a16) {
FuzzerInjectionPoint(7);
    -a15;
FuzzerInjectionPoint(8);
    const v18 = ~a16;
FuzzerInjectionPoint(9);
    try { a14(1172, 1172); } catch (e) {}
FuzzerInjectionPoint(10);
    a15 & a15;
FuzzerInjectionPoint(11);
    const v28 = {

        b: a15,

        ...Int8Array,

        h: v18,

        e: 9007199254740991,

        a: Float32Array,

        p(a22, a23) {
FuzzerInjectionPoint(18);
            return this;
FuzzerInjectionPoint(19);
        },

        f: 0,

        [4]: a14,

        __proto__: BigInt64Array,

        d: 85,

        h: Float32Array,

        set b(a25) {
FuzzerInjectionPoint(26);
            super[a25] = this;
FuzzerInjectionPoint(27);
        },

        10000: 85,

        10: 1172,

        [0]: 257,

        maxByteLength: 85,

        8: 1172,

        [9007199254740991](a27) {
FuzzerInjectionPoint(34);
        },

        type: "name",

        a: Float32Array,

        10000: BigInt64Array,

        maxByteLength: 4,

    };
FuzzerInjectionPoint(40);
    let v29;
FuzzerInjectionPoint(41);
    try { v29 = v28.includes(); } catch (e) {}
FuzzerInjectionPoint(42);
    const v30 = v29 ?? v29;
FuzzerInjectionPoint(43);
    const v31 = v30 ?? v30;
FuzzerInjectionPoint(44);
    v31 ?? v31;
FuzzerInjectionPoint(45);
    try {
FuzzerInjectionPoint(46);
        let [...v34] = v1;
FuzzerInjectionPoint(47);
    } catch(e35) {
FuzzerInjectionPoint(48);
        f0();
FuzzerInjectionPoint(49);
    }
FuzzerInjectionPoint(50);
    const v39 = new WeakMap();
FuzzerInjectionPoint(51);
    let v40;
FuzzerInjectionPoint(52);
    try { v40 = v39.delete(v28); } catch (e) {}
FuzzerInjectionPoint(53);
    class C41 {

        268435440 = v40;

        set h(a43) {
FuzzerInjectionPoint(56);
        }

        static ["POSITIVE_INFINITY"] = "l9id";

        static [WeakMap] = v39;

    }
FuzzerInjectionPoint(60);
}
FuzzerInjectionPoint(61);
f13();
FuzzerInjectionPoint(62);
f13();
FuzzerInjectionPoint(63);
%OptimizeFunctionOnNextCall(f13);
FuzzerInjectionPoint(64);
f13();