
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v9 = {

        valueOf(a5, a6) {
FuzzerInjectionPoint(4);
            gc();
FuzzerInjectionPoint(5);
            return 1073741824;
FuzzerInjectionPoint(6);
        },

        [1073741824]: 1073741824,

    };
FuzzerInjectionPoint(9);
    return v9;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v10 = f2();
FuzzerInjectionPoint(12);
function f11(a12, a13) {
FuzzerInjectionPoint(13);
    const v20 = {

        b: f2,

        [338](a15) {
FuzzerInjectionPoint(16);
        },

        set d(a17) {
FuzzerInjectionPoint(18);
        },

        65536: a12,

        f: v10,

        [f2]: f2,

        g: WeakSet,

        52: a12,

        ...v10,

        ...a12,

        2: f2,

        get c() {
FuzzerInjectionPoint(28);
            a13 << this;
FuzzerInjectionPoint(29);
            return this;
FuzzerInjectionPoint(30);
        },

    };
FuzzerInjectionPoint(32);
    return v20;
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
f11(f11(WeakSet, WeakSet));