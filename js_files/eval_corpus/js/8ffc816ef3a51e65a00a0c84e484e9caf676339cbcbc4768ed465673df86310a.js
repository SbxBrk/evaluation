
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
/a\wB(?:a{5,1000000}){3,1000000}a\WYfY(\xed\xb0\x80)\x01G+/udsiy;
FuzzerInjectionPoint(2);
function F1(a3) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    gc();
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F1();
FuzzerInjectionPoint(7);
new F1(F1);
FuzzerInjectionPoint(8);