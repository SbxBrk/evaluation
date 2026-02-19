
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [10,0,13,12897,-4096];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v2 = v0[10];
FuzzerInjectionPoint(4);
    ([-47675,-64045,1376283592,4,2147483649,-65537,512,-16873,268435440,-2]).constructor;
FuzzerInjectionPoint(5);
    return v2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function F5(a7, a8) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v9 = new F5();
FuzzerInjectionPoint(11);
class C11 {

}
FuzzerInjectionPoint(13);
Object.defineProperty(WeakSet, Symbol.toPrimitive, { writable: true, configurable: true, value: f1 });
FuzzerInjectionPoint(14);
function f15(a16, a17) {
FuzzerInjectionPoint(15);
    const v21 = {

        [a16]: a16,

        d: v0,

        [WeakSet]: a17,

        h: v9,

        ...a16,

        p(a19, a20) {
FuzzerInjectionPoint(22);
            return this;
FuzzerInjectionPoint(23);
        },

        b: a17,

        e: 5,

        [a17]: WeakSet,

        b: C11,

    };
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
const v24 = new Uint8Array(255);
FuzzerInjectionPoint(31);
v24.find(f15);