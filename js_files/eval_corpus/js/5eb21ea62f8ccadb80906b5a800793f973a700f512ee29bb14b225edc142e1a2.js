
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int32Array();
FuzzerInjectionPoint(2);
const v2 = v1.lastIndexOf();
FuzzerInjectionPoint(3);
function f3(a4) {
FuzzerInjectionPoint(4);
    const t3 = [1000.0,3.9166791811024576e+307,-8.453085477322237e+307,3.0,-7.127420819081367,-890.3838258521229,1.0,-0.0,1.7976931348623157e+308];
FuzzerInjectionPoint(5);
    t3.length %= v2;
FuzzerInjectionPoint(6);
    return a4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v6 = f3(v2);
FuzzerInjectionPoint(9);
f3(v1);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(11);
f3(v6);
FuzzerInjectionPoint(12);