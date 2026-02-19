
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (const v4 of "execution") {
FuzzerInjectionPoint(2);
    gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f11() {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C12 {

}
FuzzerInjectionPoint(8);
[33761,268435440,10,-4096,155754991,127,9007199254740992,9012,-9223372036854775807];
FuzzerInjectionPoint(9);
function F15(a17, a18) {
FuzzerInjectionPoint(10);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
}