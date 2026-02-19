
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C4 {

}
FuzzerInjectionPoint(6);
new C4();
FuzzerInjectionPoint(7);
new C4();
FuzzerInjectionPoint(8);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(9);
    F1[65535n !== F1];
FuzzerInjectionPoint(10);
    new C4();
FuzzerInjectionPoint(11);
}