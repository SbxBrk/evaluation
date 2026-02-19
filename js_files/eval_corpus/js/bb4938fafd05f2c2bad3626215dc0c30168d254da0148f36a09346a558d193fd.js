
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f7() {
FuzzerInjectionPoint(2);
    const v8 = `
FuzzerInjectionPoint(3);
    `;
FuzzerInjectionPoint(4);
    eval(v8);
FuzzerInjectionPoint(5);
    return v8;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Int16Array.valueOf = f7;
FuzzerInjectionPoint(8);
Float32Array.byteOffset >>>= Int16Array;
FuzzerInjectionPoint(9);