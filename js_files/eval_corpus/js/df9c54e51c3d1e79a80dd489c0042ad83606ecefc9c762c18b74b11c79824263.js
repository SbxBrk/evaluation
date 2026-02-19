
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 5; v0++) {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        return f1;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function F3(a5) {
FuzzerInjectionPoint(9);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v8 = new Uint8ClampedArray(54109);
FuzzerInjectionPoint(12);
new F3(F3, ...v8, 4096);
FuzzerInjectionPoint(13);