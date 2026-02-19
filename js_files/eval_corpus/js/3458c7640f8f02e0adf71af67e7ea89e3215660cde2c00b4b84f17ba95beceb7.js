
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2147483648,-227290375,8];
FuzzerInjectionPoint(2);
for (const v2 of "execution") {
FuzzerInjectionPoint(3);
    v2[0] = v2;
FuzzerInjectionPoint(4);
    gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v9 = this.console;
FuzzerInjectionPoint(7);
const v10 = v9.profileEnd();
FuzzerInjectionPoint(8);
v10 ?? v10;
FuzzerInjectionPoint(9);
const v12 = v9.context(v0);
FuzzerInjectionPoint(10);
v12.profile(v12);
FuzzerInjectionPoint(11);