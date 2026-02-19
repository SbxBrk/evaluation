
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(3);
        function f3() {
FuzzerInjectionPoint(4);
            const v4 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
            for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(6);
                const v6 = v4[v5];
FuzzerInjectionPoint(7);
                v6 * v4;
FuzzerInjectionPoint(8);
                v4 != v6;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            return f3;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        f3();
FuzzerInjectionPoint(13);
        ("h")[v2];
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return "h";
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(20);
f1();
FuzzerInjectionPoint(21);