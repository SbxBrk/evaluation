
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    let v2 = 1;
FuzzerInjectionPoint(4);
    const v6 = new Int16Array(2891);
FuzzerInjectionPoint(5);
    for (const v7 in v6) {
FuzzerInjectionPoint(6);
        const v8 = ++v2;
FuzzerInjectionPoint(7);
        const v13 = [("MIN_SAFE_INTEGER").constructor.fromCodePoint(v8, v7, 2891)];
FuzzerInjectionPoint(8);
        Reflect.apply(Date.parse, "MIN_SAFE_INTEGER", v13);
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
new F0();
FuzzerInjectionPoint(12);