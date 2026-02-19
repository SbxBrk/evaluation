
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3) {
FuzzerInjectionPoint(5);
    class C4 {

    }
FuzzerInjectionPoint(7);
    const v7 = new FinalizationRegistry(Date);
FuzzerInjectionPoint(8);
    v7.register(C4);
FuzzerInjectionPoint(9);
    function f9(a10, a11) {
FuzzerInjectionPoint(10);
        v7.unregister(F0);
FuzzerInjectionPoint(11);
        return a3;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v15 = {

        valueOf(a14) {
FuzzerInjectionPoint(15);
            return a14;
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    return v15;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v16 = f2(f2);
FuzzerInjectionPoint(21);
function F17(a19, a20, a21) {
FuzzerInjectionPoint(22);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
new F17(F0, f2, v16);
FuzzerInjectionPoint(25);
gc();
FuzzerInjectionPoint(26);
new Int8Array(4294967296);