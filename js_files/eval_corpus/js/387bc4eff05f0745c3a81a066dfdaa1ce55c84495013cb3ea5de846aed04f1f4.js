
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
/\8PKa$foo(?<!bar)baz/mgi;
FuzzerInjectionPoint(2);
/\bBa\Bb+/usgi;
FuzzerInjectionPoint(3);
new Int16Array(2);
FuzzerInjectionPoint(4);
const v16 = new Uint8ClampedArray(1254);
FuzzerInjectionPoint(5);
for (const v19 of v16) {
FuzzerInjectionPoint(6);
    let v20 = BigInt64Array % 1;
FuzzerInjectionPoint(7);
    v20++;
FuzzerInjectionPoint(8);
    const v23 = new Float64Array();
FuzzerInjectionPoint(9);
    function F27(a29, a30, a31) {
FuzzerInjectionPoint(10);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
        a31(Uint32Array, 536870889n, 257, a31, v23);
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v33 = -v20;
FuzzerInjectionPoint(14);
    v33 >>> v33;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);