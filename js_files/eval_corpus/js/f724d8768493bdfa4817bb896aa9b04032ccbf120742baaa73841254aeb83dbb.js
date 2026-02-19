
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    let v4;
FuzzerInjectionPoint(3);
    try { v4 = a2(); } catch (e) {}
FuzzerInjectionPoint(4);
    ("ignoreCase").lastIndexOf(1.6245011032461675e+308, v4);
FuzzerInjectionPoint(5);
    return "-4294967296";
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1(f1);
FuzzerInjectionPoint(8);