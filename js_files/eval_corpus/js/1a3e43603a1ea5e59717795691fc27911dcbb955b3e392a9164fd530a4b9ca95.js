
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (const v1 of "execution") {
FuzzerInjectionPoint(2);
    class C2 {

    }
FuzzerInjectionPoint(4);
    function F3() {
FuzzerInjectionPoint(5);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v5 = new F3();
FuzzerInjectionPoint(8);
    for (let i7 = 0;

        (() => {
FuzzerInjectionPoint(10);
            const v9 = i7 < 9;
FuzzerInjectionPoint(11);
            Object.defineProperty(C2, "f", { writable: true, configurable: true, value: i7 });
FuzzerInjectionPoint(12);
            return v9;
FuzzerInjectionPoint(13);
        })();

        i7++) {
FuzzerInjectionPoint(15);
        try { v5("execution", v1, i7, i7, C2); } catch (e) {}
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
}