
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v3 = 0;
FuzzerInjectionPoint(2);
do {
FuzzerInjectionPoint(3);
    v3++;
FuzzerInjectionPoint(4);
} while (v3 < 5)
FuzzerInjectionPoint(5);
new Uint8ClampedArray();
FuzzerInjectionPoint(6);
function f12(a13, a14) {
FuzzerInjectionPoint(7);
    const v15 = {

        [a13]: a13,

        d: WeakSet,

        [WeakSet]: a14,

        h: a13,

        [a14]: WeakSet,

        b: WeakSet,

    };
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f12(WeakSet, WeakSet);
FuzzerInjectionPoint(17);
const v20 = new Uint8Array(255);
FuzzerInjectionPoint(18);
v20.find(f12);