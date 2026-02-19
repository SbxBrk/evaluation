
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = `
FuzzerInjectionPoint(2);
    function F6(a8) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v11 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(6);
    new Float32Array(F6, ...v11, 4096);
FuzzerInjectionPoint(7);
`;
FuzzerInjectionPoint(8);
eval(v4);
FuzzerInjectionPoint(9);