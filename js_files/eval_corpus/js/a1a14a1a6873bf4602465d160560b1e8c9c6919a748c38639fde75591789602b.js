
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 4;
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    const v7 = new Int16Array(2891);
FuzzerInjectionPoint(4);
    for (const v8 in v7) {
FuzzerInjectionPoint(5);
        const v9 = ++v0;
FuzzerInjectionPoint(6);
        ("63515").constructor.fromCodePoint(v9).toLocaleUpperCase();
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return v7;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v14 = f1();
FuzzerInjectionPoint(11);
const v15 = f1(f1, v14, v0);
FuzzerInjectionPoint(12);
f1(v14, v15, v15);
FuzzerInjectionPoint(13);