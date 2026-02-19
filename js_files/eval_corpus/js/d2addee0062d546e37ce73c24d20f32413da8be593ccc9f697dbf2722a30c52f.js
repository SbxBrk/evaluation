
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
let v2 = 5;
FuzzerInjectionPoint(5);
function f3() {
FuzzerInjectionPoint(6);
    const v4 = { maxByteLength: v2 };
FuzzerInjectionPoint(7);
    class C6 {

    }
FuzzerInjectionPoint(9);
    const v7 = undefined >>> undefined;
FuzzerInjectionPoint(10);
    const v8 = f0();
FuzzerInjectionPoint(11);
    function f9() {
FuzzerInjectionPoint(12);
        for (const v10 in f0) {
FuzzerInjectionPoint(13);
            v8[v10];
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        return f3;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    v2 = v7;
FuzzerInjectionPoint(18);
    return f3;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f3();
FuzzerInjectionPoint(21);
f3();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(23);
f3();