
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 5; v0++) {
FuzzerInjectionPoint(2);
    function F1() {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v5 = new Proxy(F1, {});
FuzzerInjectionPoint(6);
    const t5 = constructor();
FuzzerInjectionPoint(7);
    t5.__proto__ = v5;
FuzzerInjectionPoint(8);
    try {
FuzzerInjectionPoint(9);
        eval("sign");
FuzzerInjectionPoint(10);
    } catch(e11) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);