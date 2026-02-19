
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[2.2250738585072014e-308,0.0,-2.0,969.5706066830969,706.5050606718723,-3.0];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f2.toString();
FuzzerInjectionPoint(5);
function f5() {
FuzzerInjectionPoint(6);
    let v6 = -163530867;
FuzzerInjectionPoint(7);
    v6--;
FuzzerInjectionPoint(8);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f8.d = v6;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f5();
FuzzerInjectionPoint(13);
f5();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(15);
f5();
FuzzerInjectionPoint(16);