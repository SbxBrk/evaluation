
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4) {
FuzzerInjectionPoint(2);
    const v5 = {};
FuzzerInjectionPoint(3);
    function f6() {
FuzzerInjectionPoint(4);
        return -4.0;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f7(a8) {
FuzzerInjectionPoint(7);
        return a4;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v9 = {};
FuzzerInjectionPoint(10);
    class C10 {

    }
FuzzerInjectionPoint(12);
    const v11 = [a4,a4];
FuzzerInjectionPoint(13);
    v11[4];
FuzzerInjectionPoint(14);
    [[-4.0,f6,v11,-3.368295589687382e+307,a4,v5,f7]];
FuzzerInjectionPoint(15);
    const v16 = new Map();
FuzzerInjectionPoint(16);
    v16.get();
FuzzerInjectionPoint(17);
    const v18 = [65536];
FuzzerInjectionPoint(18);
    (v18 < "function" ? v18 : "function").pop();
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f3();
FuzzerInjectionPoint(21);
f3();
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(23);
f3();