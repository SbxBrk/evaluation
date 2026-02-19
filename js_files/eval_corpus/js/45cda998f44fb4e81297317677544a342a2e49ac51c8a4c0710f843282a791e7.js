
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [4,-25701,1354797175];
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        v2.filter(a4);
FuzzerInjectionPoint(5);
    } catch(e6) {
FuzzerInjectionPoint(6);
        ("-52188").endsWith("g", e6.message);
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return f3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v9 = f3(f3);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(12);
v9(f3);
FuzzerInjectionPoint(13);