
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return ("race").codePointAt(f0);
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4) {
FuzzerInjectionPoint(5);
    const v5 = `
FuzzerInjectionPoint(6);
        const v10 = new SharedArrayBuffer(4, { maxByteLength: 1024 });
FuzzerInjectionPoint(7);
        new Int32Array(v10);

    `;
FuzzerInjectionPoint(9);
    eval(v5).reverse();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0.toString = f3;
FuzzerInjectionPoint(12);
f0();