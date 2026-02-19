
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const t3 = ("-2").__proto__;
FuzzerInjectionPoint(5);
t3.__proto__ = F0;
FuzzerInjectionPoint(6);
delete F0.d;
FuzzerInjectionPoint(7);