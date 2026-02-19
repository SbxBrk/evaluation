
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f7() {
FuzzerInjectionPoint(4);
        return 1628;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function F9(a11, a12, a13, a14) {
FuzzerInjectionPoint(7);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
        a11.valueOf = f7;
FuzzerInjectionPoint(9);
        ("undefined").constructor.fromCharCode(1, 2147483649, F9, a14, a13).localeCompare();
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    const v20 = new F9(F9);
FuzzerInjectionPoint(12);
    const v21 = v20.constructor;
FuzzerInjectionPoint(13);
    new v21(Uint8Array, v21, Uint8Array, 862);
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
new F0();
FuzzerInjectionPoint(16);