
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    let v3;
FuzzerInjectionPoint(3);
    try { v3 = a2("Nn"); } catch (e) {}
FuzzerInjectionPoint(4);
    this.console.trace(v3, "Nn");
FuzzerInjectionPoint(5);
    return a2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1(f1);
FuzzerInjectionPoint(8);