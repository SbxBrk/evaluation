
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    ("undefined").constructor.fromCharCode(1, 4294967296, F3, a8).localeCompare();
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f14() {
FuzzerInjectionPoint(6);
    return -(-663532.7850352083);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
F3.valueOf = f14;
FuzzerInjectionPoint(9);
const v17 = new F3();
FuzzerInjectionPoint(10);
const t9 = v17.constructor;
FuzzerInjectionPoint(11);
new t9(-621567765, f14, 982587570, 982587570);
FuzzerInjectionPoint(12);