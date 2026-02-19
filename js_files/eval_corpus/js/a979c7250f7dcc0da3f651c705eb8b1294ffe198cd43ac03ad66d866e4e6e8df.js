
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [-0.32165504736972217,1000000000.0,-6.742308918658757e+307,-110.97179883254466,1.0,-5.0,1.0,-3.4192482922177336e+307,1000000000.0,-3.259945905649073];
FuzzerInjectionPoint(3);
    function f3(a4) {
FuzzerInjectionPoint(4);
        a4.length;
FuzzerInjectionPoint(5);
        return v1;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f3(arguments);
FuzzerInjectionPoint(8);
    Object.defineProperty(arguments, "e", { enumerable: true, set: f3 });
FuzzerInjectionPoint(9);
    arguments.e = v1;
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v7 = f0();
FuzzerInjectionPoint(13);
v7();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(v7);
FuzzerInjectionPoint(15);
v7();
FuzzerInjectionPoint(16);