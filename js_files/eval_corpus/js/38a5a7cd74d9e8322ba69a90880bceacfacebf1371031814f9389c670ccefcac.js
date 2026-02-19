
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = { a: "a" };
FuzzerInjectionPoint(3);
    const v3 = v2.a;
FuzzerInjectionPoint(4);
    v3 != v3;
FuzzerInjectionPoint(5);
    return v2.a;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f6(a7, a8) {
FuzzerInjectionPoint(8);
    const v9 = {};
FuzzerInjectionPoint(9);
    for (let i11 = 0; i11 < 9; i11++) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    v9.constructor = f1;
FuzzerInjectionPoint(12);
    const v17 = v9.constructor;
FuzzerInjectionPoint(13);
    const v18 = new v17();
FuzzerInjectionPoint(14);
    const v19 = v17();
FuzzerInjectionPoint(15);
    v19.toString(v18)[9];
FuzzerInjectionPoint(16);
    return v19;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f6("a", f1);
FuzzerInjectionPoint(19);
f6();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(21);
f6();
FuzzerInjectionPoint(22);