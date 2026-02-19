
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(2);
    return 2371;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Object.defineProperty(Date, "valueOf", { writable: true, enumerable: true, value: f4 });
FuzzerInjectionPoint(5);
new Date("0", "e", 5, 5, Date);
FuzzerInjectionPoint(6);