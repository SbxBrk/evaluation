
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    a5 << a5;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v7 = new F2(1e-15, 127n);
FuzzerInjectionPoint(6);
try {
FuzzerInjectionPoint(7);
    v7.trimEnd();
FuzzerInjectionPoint(8);
} catch(e9) {
FuzzerInjectionPoint(9);
    e9.stack;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
function F12(a14, a15, a16) {
FuzzerInjectionPoint(12);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
    a16--;
FuzzerInjectionPoint(14);
    ([Float32Array]).flat().fill(a16);
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
new F12(Float32Array, v7, v7);
FuzzerInjectionPoint(17);