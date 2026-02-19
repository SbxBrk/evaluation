
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1000000.0,0.014234501761067442,111.85240990318448,NaN,1000.0,0.8015664788631287,3.0,1.0,-3.8206199326475705];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    function f2(a3) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function f4(a5) {
FuzzerInjectionPoint(6);
        const v6 = f2 != v0;
FuzzerInjectionPoint(7);
        !v6;
FuzzerInjectionPoint(8);
        v6 ? f2 : v0;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f4();
FuzzerInjectionPoint(11);
    const v11 = ("1073741823")[2];
FuzzerInjectionPoint(12);
    v11.trim();
FuzzerInjectionPoint(13);
    v11.valueOf(f1);
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);