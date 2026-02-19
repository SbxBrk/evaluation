
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return { maxByteLength: 2147483648, f: "d" };
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = f0();
FuzzerInjectionPoint(5);
function f7(a8, a9) {
FuzzerInjectionPoint(6);
    const v10 = {

        maxByteLength: 257,

        f: a8,

        ...a8,

        [1073741825]: 257,

        __proto__: f0,

        f: f0,

    };
FuzzerInjectionPoint(14);
    return 1073741825;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f7(f0, f7);
FuzzerInjectionPoint(17);
f7(v4);