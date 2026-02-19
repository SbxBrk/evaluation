
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
for (const v2 of "execution") {
FuzzerInjectionPoint(5);
    gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v9 = this.WeakRef;
FuzzerInjectionPoint(8);
const v10 = new v9(f0);
FuzzerInjectionPoint(9);
try { v10(v9, v10, this, v9, v10); } catch (e) {}
FuzzerInjectionPoint(10);