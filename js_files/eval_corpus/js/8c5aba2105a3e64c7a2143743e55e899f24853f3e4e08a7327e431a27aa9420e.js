
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i2 = 0, i3 = 10; i3; i3--) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(4);
    const v13 = String.fromCodePoint(65536);
FuzzerInjectionPoint(5);
    try {
FuzzerInjectionPoint(6);
        let v19 = Date["now"](..."now", undefined, ...v13, eval(v13));
FuzzerInjectionPoint(7);
        v19 = 3064346285;
FuzzerInjectionPoint(8);
    } catch(e20) {
FuzzerInjectionPoint(9);
        Date.parse(e20.stack);
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);