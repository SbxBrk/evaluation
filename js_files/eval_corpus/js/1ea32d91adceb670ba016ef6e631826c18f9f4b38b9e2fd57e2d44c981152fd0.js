
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    a3 ?? a3;
FuzzerInjectionPoint(3);
    a4 ?? a4;
FuzzerInjectionPoint(4);
    a2 ?? a2;
FuzzerInjectionPoint(5);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(6);
        ("p")[1073741824];
FuzzerInjectionPoint(7);
        Int16Array["p"] = v8;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return Int16Array;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1(Int16Array, f1, Int16Array);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);