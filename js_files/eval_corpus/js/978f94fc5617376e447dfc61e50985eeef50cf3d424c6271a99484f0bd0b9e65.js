
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return f0;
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
    let v7 = undefined >>> undefined;
FuzzerInjectionPoint(10);
    v7++;
FuzzerInjectionPoint(11);
    const v9 = f0();
FuzzerInjectionPoint(12);
    function f10() {
FuzzerInjectionPoint(13);
        for (const v11 in f0) {
FuzzerInjectionPoint(14);
            v9[v11];
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        return f0;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    v2 = v7;
FuzzerInjectionPoint(19);
    return f3;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f3();
FuzzerInjectionPoint(22);
f3();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(24);
f3();