
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = this.Intl.RelativeTimeFormat;
FuzzerInjectionPoint(2);
for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(3);
    const v5 = "p" + v3;
FuzzerInjectionPoint(4);
    try { new v2(v5); } catch (e) {}
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);