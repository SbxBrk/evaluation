
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 0;
FuzzerInjectionPoint(2);
const v1 = v0++;
FuzzerInjectionPoint(3);
function F2(a4, a5) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(6);
        v7--;
FuzzerInjectionPoint(7);
        const v9 = BigInt(v7);
FuzzerInjectionPoint(8);
        v7++;
FuzzerInjectionPoint(9);
        BigInt.asIntN(v0, v9);
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
new F2(v1, v0);
FuzzerInjectionPoint(13);