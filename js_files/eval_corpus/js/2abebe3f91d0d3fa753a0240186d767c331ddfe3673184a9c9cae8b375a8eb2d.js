
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3) {
FuzzerInjectionPoint(5);
    let v4 = 16;
FuzzerInjectionPoint(6);
    const v7 = new Int16Array(2891);
FuzzerInjectionPoint(7);
    for (const v8 in v7) {
FuzzerInjectionPoint(8);
        const v9 = ++v4;
FuzzerInjectionPoint(9);
        ("63515").constructor.fromCodePoint(v9).fontsize("63515").normalize();
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return 2891;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
Object.defineProperty(F0, "toString", { writable: true, enumerable: true, value: f2 });
FuzzerInjectionPoint(14);
class C15 {

    [F0];

}