
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
128 ** "-767161113";
FuzzerInjectionPoint(2);
class C4 {

    static set f(a6) {
FuzzerInjectionPoint(4);
        let v7 = new WebAssembly.Memory({ initial: 5, maximum: 65261, address: 'i32' });
FuzzerInjectionPoint(5);
    }

    get e() {
FuzzerInjectionPoint(7);
        super.h = "-2147483647";
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
function f9(a10, a11) {
FuzzerInjectionPoint(11);
    a11?.[148].toReversed(128);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
function f14(a15) {
FuzzerInjectionPoint(14);
    const v16 = { ...a15 };
FuzzerInjectionPoint(15);
    return 128;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
try {
FuzzerInjectionPoint(18);
} finally {
FuzzerInjectionPoint(19);
    try {
FuzzerInjectionPoint(20);
    const t0 = "bigint";
FuzzerInjectionPoint(21);
    t0(f14, f9, f14, "bigint");
FuzzerInjectionPoint(22);
    } catch (e) {}
FuzzerInjectionPoint(23);
}