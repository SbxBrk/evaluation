
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4) {
FuzzerInjectionPoint(5);
    let v5 = 2891;
FuzzerInjectionPoint(6);
    const v7 = new Int16Array(v5);
FuzzerInjectionPoint(7);
    for (const v8 in v7) {
FuzzerInjectionPoint(8);
        const v9 = ++v5;
FuzzerInjectionPoint(9);
        ("7").constructor.fromCodePoint(v9).fontsize().normalize();
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return v5;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
Object.defineProperty(F1, "toString", { writable: true, enumerable: true, value: f3 });
FuzzerInjectionPoint(14);
class C14 {

    [F1];

}