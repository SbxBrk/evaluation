
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f13() {
FuzzerInjectionPoint(2);
    const v14 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    v14[5] = v14;
FuzzerInjectionPoint(4);
    for (let v15 = 0; v15 < 5; v15++) {
FuzzerInjectionPoint(5);
        const v16 = v14[v15];
FuzzerInjectionPoint(6);
        v16 != v16;
FuzzerInjectionPoint(7);
        const v18 = v16 >> v16;
FuzzerInjectionPoint(8);
        v18 - v18;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
({ ..."NEGATIVE_INFINITY" })[6];
FuzzerInjectionPoint(12);
f13();
FuzzerInjectionPoint(13);
f13();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f13);
FuzzerInjectionPoint(15);
f13();
FuzzerInjectionPoint(16);