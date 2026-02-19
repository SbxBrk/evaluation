
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    return a3;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4(a5) {
FuzzerInjectionPoint(5);
    function f6(a7, a8) {
FuzzerInjectionPoint(6);
        const v10 = new f0();
FuzzerInjectionPoint(7);
        v10.constructor(f6, "536870887", f6).caller;
FuzzerInjectionPoint(8);
        return "536870887";
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    new Promise(f6);
FuzzerInjectionPoint(11);
    return a5;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f4();
FuzzerInjectionPoint(14);
f4();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(16);
f4(f4);
FuzzerInjectionPoint(17);