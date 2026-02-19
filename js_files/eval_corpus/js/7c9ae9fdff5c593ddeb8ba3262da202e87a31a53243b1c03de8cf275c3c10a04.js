
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(2);
    try { Array(); } catch (e) {}
FuzzerInjectionPoint(3);
    function F4() {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v6 = new F4();
FuzzerInjectionPoint(7);
    for (let i8 = 0;

        (() => {
FuzzerInjectionPoint(9);
            const v10 = i8 < 9;
FuzzerInjectionPoint(10);
            new F4();
FuzzerInjectionPoint(11);
            return v10;
FuzzerInjectionPoint(12);
        })();

        i8++) {
FuzzerInjectionPoint(14);
        try { v6(); } catch (e) {}
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v17 = { b: "replace" };
FuzzerInjectionPoint(18);
new Int32Array();