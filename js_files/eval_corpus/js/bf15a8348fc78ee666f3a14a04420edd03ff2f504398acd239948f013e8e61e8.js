
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    function f3(a4, a5) {
FuzzerInjectionPoint(3);
        return ("function").localeCompare(f1, f3, f3);
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    f3.numeric = f3;
FuzzerInjectionPoint(6);
    new Promise(f3);
FuzzerInjectionPoint(7);
    return Promise;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);