
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C4 {

}
FuzzerInjectionPoint(6);
for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f6() {
FuzzerInjectionPoint(9);
    Math.atan();
FuzzerInjectionPoint(10);
    Math.atanh();
FuzzerInjectionPoint(11);
    (122).toString();
FuzzerInjectionPoint(12);
    for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(13);
        Math.pow();
FuzzerInjectionPoint(14);
        (122).constructor;
FuzzerInjectionPoint(15);
        (-2444n).toLocaleString().small();
FuzzerInjectionPoint(16);
        function f18(a19) {
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        Math.log();
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f6();
FuzzerInjectionPoint(22);
f6();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(24);
f6();