
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [F0];
FuzzerInjectionPoint(5);
function f4() {
FuzzerInjectionPoint(6);
    function f6(a7) {
FuzzerInjectionPoint(7);
        return -163530867;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    new f6(..."15", -163530867, ...v2);
FuzzerInjectionPoint(10);
    return F0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f4();
FuzzerInjectionPoint(13);
f4();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(15);
f4();
FuzzerInjectionPoint(16);