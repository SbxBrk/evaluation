
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [9007199254740990,-65537,65536];
FuzzerInjectionPoint(2);
function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    ("undefined").constructor.fromCharCode(1, 4294967296, F4, a9).localeCompare();
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f15() {
FuzzerInjectionPoint(7);
    return -(-663532.7850352083);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
F4.valueOf = f15;
FuzzerInjectionPoint(10);
new F4(v3, v3, 64, -1);
FuzzerInjectionPoint(11);
new F4(F4, F4, F4, f15);
FuzzerInjectionPoint(12);