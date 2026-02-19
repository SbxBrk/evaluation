
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    let v3 = -5.738374756889004;
FuzzerInjectionPoint(3);
    v3--;
FuzzerInjectionPoint(4);
    function f6(a7, a8) {
FuzzerInjectionPoint(5);
        const v10 = Math.constructor;
FuzzerInjectionPoint(6);
        v10.entries(Int16Array, [-5.3328991124504875e+305,1.1438510951056284e+308,1.7976931348623157e+308,-1000000.0,-1.834347376665825,629.2680033058446,-2.2250738585072014e-308,4.761415468154258,-994198.1406828042], v10.is(a8, v3));
FuzzerInjectionPoint(7);
        return a8;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f6("atan2", "atan2");
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1("atan2");
FuzzerInjectionPoint(12);
f1("atan2");
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(14);
f1("atan2");
FuzzerInjectionPoint(15);