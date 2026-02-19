
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.c = -536870912;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v3 = new F0();
FuzzerInjectionPoint(6);
const v5 = [-4,-9223372036854775807,65535,-46060,512];
FuzzerInjectionPoint(7);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(8);
    try {
FuzzerInjectionPoint(9);
        f7(BigUint64Array, "eiUv", v3);
FuzzerInjectionPoint(10);
    } catch(e12) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    for (const v13 in a10) {
FuzzerInjectionPoint(13);
        v5[a10];
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return a10;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f7("eiUv", F0, v3);
FuzzerInjectionPoint(18);