
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = { [Int8Array]: a3 };
FuzzerInjectionPoint(3);
    return f1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f1(f1, Int8Array);
FuzzerInjectionPoint(6);
f1();
FuzzerInjectionPoint(7);
new Int8Array(1347059901);
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);