
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    let v3 = undefined;
FuzzerInjectionPoint(3);
    const v4 = { a: 2455, a: -163530867 };
FuzzerInjectionPoint(4);
    new BigInt64Array();
FuzzerInjectionPoint(5);
    v3 = v4;
FuzzerInjectionPoint(6);
    return -163530867;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
const v11 = { a: -4294967295, a: -163530867 };
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);