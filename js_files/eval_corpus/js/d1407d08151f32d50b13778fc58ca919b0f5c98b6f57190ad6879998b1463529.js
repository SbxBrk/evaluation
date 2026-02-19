
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-2.2250738585072014e-308,9.675276817655359];
FuzzerInjectionPoint(2);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(3);
    function F2() {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v4 = new F2();
FuzzerInjectionPoint(7);
    for (let v6 = 0; v6 < 50; v6++) {
FuzzerInjectionPoint(8);
        v6 < 9;
FuzzerInjectionPoint(9);
        v6 === "bigint";
FuzzerInjectionPoint(10);
        try { v4(); } catch (e) {}
FuzzerInjectionPoint(11);
        v6++;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);