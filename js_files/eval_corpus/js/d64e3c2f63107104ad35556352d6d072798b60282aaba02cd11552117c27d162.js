
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigUint64Array();
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    function f4() {
FuzzerInjectionPoint(4);
        const v5 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
        v5.fill() == v1;
FuzzerInjectionPoint(6);
        return v5.fill(f4);
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f4();
FuzzerInjectionPoint(9);
    return f4;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);