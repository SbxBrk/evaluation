
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    return 2147483648;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1.toString = f2;
FuzzerInjectionPoint(8);
function f4() {
FuzzerInjectionPoint(9);
    const v5 = [536870912,4];
FuzzerInjectionPoint(10);
    v5[f1] <<= 9;
FuzzerInjectionPoint(11);
    return v5;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f4();
FuzzerInjectionPoint(14);
f4();
FuzzerInjectionPoint(15);