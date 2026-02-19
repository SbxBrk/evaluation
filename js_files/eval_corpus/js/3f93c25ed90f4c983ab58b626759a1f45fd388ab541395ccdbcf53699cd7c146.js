
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    let v3 = -163530867;
FuzzerInjectionPoint(3);
    v3++;
FuzzerInjectionPoint(4);
    function f5(a6) {
FuzzerInjectionPoint(5);
        const v7 = { a: 2455, a: v3 };
FuzzerInjectionPoint(6);
        return a6;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f5();
FuzzerInjectionPoint(9);
    return Int32Array;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
const v12 = { a: -4294967295, a: Int32Array };
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);