
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    const v4 = Math.cos(-1000000000.0);
FuzzerInjectionPoint(4);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(5);
        const v6 = v2[v5];
FuzzerInjectionPoint(6);
        class C8 extends WeakMap {

        }
FuzzerInjectionPoint(8);
        try { C8.call(v2); } catch (e) {}
FuzzerInjectionPoint(9);
        const v10 = [v6];
FuzzerInjectionPoint(10);
        function f11(a12, a13) {
FuzzerInjectionPoint(11);
            ~v10;
FuzzerInjectionPoint(12);
            return Math;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    v2[127] %= v4;
FuzzerInjectionPoint(16);
    return f1;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(21);
f1();