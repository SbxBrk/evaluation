
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(2);
    const v0 = {};
FuzzerInjectionPoint(3);
    function F1() {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v3 = new F1();
FuzzerInjectionPoint(7);
    for (let v4 = 0; v4 < 50; v4++) {
FuzzerInjectionPoint(8);
        const v7 = new Uint32Array();
FuzzerInjectionPoint(9);
        function f8() {
FuzzerInjectionPoint(10);
            return v7;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        v4 < 9;
FuzzerInjectionPoint(13);
        v4 === "bigint";
FuzzerInjectionPoint(14);
        try { v3(); } catch (e) {}
FuzzerInjectionPoint(15);
        v4++;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);