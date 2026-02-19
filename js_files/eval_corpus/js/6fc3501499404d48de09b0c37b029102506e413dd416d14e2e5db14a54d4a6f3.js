
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 2;
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    const v8 = new Int16Array(2891);
FuzzerInjectionPoint(4);
    for (const v9 in v8) {
FuzzerInjectionPoint(5);
        const v10 = ++v0;
FuzzerInjectionPoint(6);
        const v15 = [("63515").constructor.fromCodePoint(v10)];
FuzzerInjectionPoint(7);
        Reflect.apply(Date.parse, "63515", v15);
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return a4;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1(f1, f1, f1(f1, f1, v0));
FuzzerInjectionPoint(12);