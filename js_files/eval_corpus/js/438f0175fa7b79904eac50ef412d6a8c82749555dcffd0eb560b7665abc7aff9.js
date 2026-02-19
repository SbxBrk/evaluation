
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    ("race").codePointAt(f0);
FuzzerInjectionPoint(3);
    return f0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f3(a4) {
FuzzerInjectionPoint(6);
    const v5 = `
FuzzerInjectionPoint(7);
        const v8 = new SharedArrayBuffer(4);
FuzzerInjectionPoint(8);
        new Int32Array(v8);

    `;
FuzzerInjectionPoint(10);
    eval(v5).reverse();
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0.toString = f3;
FuzzerInjectionPoint(13);
f0();