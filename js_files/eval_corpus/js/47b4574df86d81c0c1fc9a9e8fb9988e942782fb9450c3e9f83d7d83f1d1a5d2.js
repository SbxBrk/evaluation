
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 5; v0++) {
FuzzerInjectionPoint(2);
    function F1(a3, a4, a5, a6) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v7 = new F1();
FuzzerInjectionPoint(6);
    const v8 = v7.constructor;
FuzzerInjectionPoint(7);
    v8.prototype = v8;
FuzzerInjectionPoint(8);
    const v9 = { ...v7 };
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);