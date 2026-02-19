
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5, a6, a7) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
new F2(2.2250738585072014e-308);
FuzzerInjectionPoint(5);
for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(6);
    function f10() {
FuzzerInjectionPoint(7);
        for (let v11 = 0; v11 < 32; v11++) {
FuzzerInjectionPoint(8);
            const v13 = this.setTimeout;
FuzzerInjectionPoint(9);
            v13(v13);
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f10();
FuzzerInjectionPoint(13);
    f10();
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);