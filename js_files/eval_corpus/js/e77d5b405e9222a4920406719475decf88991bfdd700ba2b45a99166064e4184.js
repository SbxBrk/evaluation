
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
    f2.prototype = f2;
FuzzerInjectionPoint(6);
    function f4(a5) {
FuzzerInjectionPoint(7);
        f2 != v0;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f4();
FuzzerInjectionPoint(10);
    const v8 = f2.apply(f2, f2);
FuzzerInjectionPoint(11);
    const v9 = v8 ?? v8;
FuzzerInjectionPoint(12);
    const v11 = ("1073741823")[2];
FuzzerInjectionPoint(13);
    v11 || v11;
FuzzerInjectionPoint(14);
    return v9;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);