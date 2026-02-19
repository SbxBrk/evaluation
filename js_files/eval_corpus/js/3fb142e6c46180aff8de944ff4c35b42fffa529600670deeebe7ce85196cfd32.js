
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1000000.0,0.014234501761067442,111.85240990318448,NaN,1000.0,0.8015664788631287,3.0,1.0,-3.8206199326475705];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    function f2(a3) {
FuzzerInjectionPoint(4);
        return v0;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f4(a5) {
FuzzerInjectionPoint(7);
        const v6 = f2 != v0;
FuzzerInjectionPoint(8);
        v6 || v6;
FuzzerInjectionPoint(9);
        return v6;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f4(f4);
FuzzerInjectionPoint(12);
    f4();
FuzzerInjectionPoint(13);
    ("1073741823")[2];
FuzzerInjectionPoint(14);
    ("1073741823")[2];
FuzzerInjectionPoint(15);
    return v0;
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