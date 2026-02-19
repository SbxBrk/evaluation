
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    ([-865879.4747004735])[([4,-61572,9,1957989437,1073741824,128,-2]).at()];
FuzzerInjectionPoint(3);
    function f8() {
FuzzerInjectionPoint(4);
        return f0;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v9 = f8.toString();
FuzzerInjectionPoint(7);
    try { v9.search(f0); } catch (e) {}
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0(f0, f0, f0);
FuzzerInjectionPoint(10);