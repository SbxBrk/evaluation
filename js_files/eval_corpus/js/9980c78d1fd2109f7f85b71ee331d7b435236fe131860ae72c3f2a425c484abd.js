
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i = 0; i < 5; i++) {

    function F2(a4) {

        if (!new.target) { throw 'must be called with new'; }

    }

    const v6 = new Uint8ClampedArray(54109);

    const v7 = new F2(F2, ...v6, 268435439);

    const t6 = v7.constructor;

    new t6(v6);

}