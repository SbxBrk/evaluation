
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8ClampedArray(Uint8ClampedArray);
FuzzerInjectionPoint(2);
function F2() {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v4 = new F2();
FuzzerInjectionPoint(6);
gc();
FuzzerInjectionPoint(7);
const v10 = [-891396520];
FuzzerInjectionPoint(8);
const v11 = [60194,2147483647,1073741824];
FuzzerInjectionPoint(9);
function f12(a13) {
FuzzerInjectionPoint(10);
    const v16 = {

        f: a13,

        4: a13,

        __proto__: v4,

        ...v10,

        h: 573,

        a: BigUint64Array,

        [-4294967295](a15) {
FuzzerInjectionPoint(18);
        },

    };
FuzzerInjectionPoint(20);
    v16[65536] = v11;
FuzzerInjectionPoint(21);
    for (let i18 = 0; i18 < 9; i18++) {
FuzzerInjectionPoint(22);
        a13 >>> i18;
FuzzerInjectionPoint(23);
        for (let v25 = 0; v25 < 5; v25++) {
FuzzerInjectionPoint(24);
            v1["p" + v25] = v25;
FuzzerInjectionPoint(25);
        }
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    return v16;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
const v28 = f12();
FuzzerInjectionPoint(30);
f12();
FuzzerInjectionPoint(31);
%OptimizeFunctionOnNextCall(f12);
FuzzerInjectionPoint(32);
f12(v28);