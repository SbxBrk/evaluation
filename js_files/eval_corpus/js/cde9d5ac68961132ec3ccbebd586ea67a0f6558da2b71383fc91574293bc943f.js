
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WeakSet();
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    const v5 = {

        f: WeakSet,

        e: v1,

        [a3]: a3,

        d: WeakSet,

        [v1]: a4,

        c: v1,

        h: a3,

        [a4]: v1,

        b: v1,

        g: a3,

        ...a4,

    };
FuzzerInjectionPoint(16);
    return v5;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v7 = f2(f2(f2, v1), WeakSet);
FuzzerInjectionPoint(19);
f2(v7, v7);
FuzzerInjectionPoint(20);
const v12 = new Uint8Array(255);
FuzzerInjectionPoint(21);
v12.find(f2);
FuzzerInjectionPoint(22);
var b = 160;
FuzzerInjectionPoint(23);
try {
FuzzerInjectionPoint(24);
    new WeakSet(v7);
FuzzerInjectionPoint(25);
} catch(e16) {
FuzzerInjectionPoint(26);
}