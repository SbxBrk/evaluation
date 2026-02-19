
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v7 = new ArrayBuffer(257, { maxByteLength: 3556 });
FuzzerInjectionPoint(4);
    const v9 = new BigInt64Array(v7);
FuzzerInjectionPoint(5);
    return v9;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v10 = new F0();
FuzzerInjectionPoint(8);
const v13 = constructor().Float16Array;
FuzzerInjectionPoint(9);
try { v13.from(v10); } catch (e) {}
FuzzerInjectionPoint(10);