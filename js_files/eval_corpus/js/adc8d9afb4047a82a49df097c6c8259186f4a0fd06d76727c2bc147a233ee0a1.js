
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return Date;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [0.47449828759740453];
FuzzerInjectionPoint(5);
function f13(a14, a15, a16) {
FuzzerInjectionPoint(6);
    const v17 = -a15;
FuzzerInjectionPoint(7);
    try { a14(); } catch (e) {}
FuzzerInjectionPoint(8);
    const v26 = {

        b: a15,

        ...Int8Array,

        h: a16,

        e: 9007199254740991,

        a: Float32Array,

        p(a20, a21) {
FuzzerInjectionPoint(15);
            return 257;
FuzzerInjectionPoint(16);
        },

        [4]: a14,

        __proto__: BigInt64Array,

        d: 85,

        h: Float32Array,

        set b(a23) {
FuzzerInjectionPoint(22);
            super[a23] = this;
FuzzerInjectionPoint(23);
        },

        10000: 85,

        10: 1172,

        [0]: 257,

        ...Date,

        get: Date,

        arguments: f1,

        e: v17,

        type: "name",

        maxByteLength: 85,

        8: 1172,

        [9007199254740991](a25) {
FuzzerInjectionPoint(35);
        },

        type: "name",

        a: Float32Array,

        10000: BigInt64Array,

        maxByteLength: 4,

    };
FuzzerInjectionPoint(41);
    const v27 = v26.a;
FuzzerInjectionPoint(42);
    new v27(v27, a14, f13, f13, a16);
FuzzerInjectionPoint(43);
    try { v26.includes(); } catch (e) {}
FuzzerInjectionPoint(44);
    try {
FuzzerInjectionPoint(45);
        let [...v30] = v2;
FuzzerInjectionPoint(46);
        const v32 = -4096n < -4096n;
FuzzerInjectionPoint(47);
        function f33(a34, a35, a36) {
FuzzerInjectionPoint(48);
            a34 == v32;
FuzzerInjectionPoint(49);
            return v32;
FuzzerInjectionPoint(50);
        }
FuzzerInjectionPoint(51);
        %OptimizeMaglevOnNextCall(f33);
FuzzerInjectionPoint(52);
    } catch(e38) {
FuzzerInjectionPoint(53);
    }
FuzzerInjectionPoint(54);
    const v40 = new WeakMap();
FuzzerInjectionPoint(55);
    class C41 {

        268435440 = v40;

        set h(a43) {
FuzzerInjectionPoint(58);
        }

    }
FuzzerInjectionPoint(60);
    return BigInt64Array;
FuzzerInjectionPoint(61);
}
FuzzerInjectionPoint(62);
f13();
FuzzerInjectionPoint(63);
f13();
FuzzerInjectionPoint(64);
%OptimizeFunctionOnNextCall(f13);
FuzzerInjectionPoint(65);
f13(f13, Int8Array, "name");