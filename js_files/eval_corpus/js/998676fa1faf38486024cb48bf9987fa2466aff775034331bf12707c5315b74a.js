
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 63020;
FuzzerInjectionPoint(2);
function F1(a3, a4) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v7 = new Int16Array(2891);
FuzzerInjectionPoint(5);
    for (const v8 in v7) {
FuzzerInjectionPoint(6);
        const v9 = ++v0;
FuzzerInjectionPoint(7);
        ("63515").constructor.fromCodePoint(v9).fontsize().normalize();
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F1();
FuzzerInjectionPoint(11);
new F1(F1, F1);
FuzzerInjectionPoint(12);
new F1(F1, F1);
FuzzerInjectionPoint(13);