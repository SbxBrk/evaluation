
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
    const v8 = f0(v4);
FuzzerInjectionPoint(11);
    const v9 = [,,,,,];
FuzzerInjectionPoint(12);
    function f10(a11, a12) {
FuzzerInjectionPoint(13);
        return { h: v9 };
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    function f14() {
FuzzerInjectionPoint(16);
        for (const v15 in f0) {
FuzzerInjectionPoint(17);
            v8[v15];
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
        return v8;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    v2 = v7;
FuzzerInjectionPoint(22);
    return f14;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f3();
FuzzerInjectionPoint(25);
f3();
FuzzerInjectionPoint(26);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(27);
f3();