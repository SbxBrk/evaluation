
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        let v7 = ([4,-61572,9,1957989437,1073741824,128,-2])["-5"];
FuzzerInjectionPoint(4);
        v7++;
FuzzerInjectionPoint(5);
        a1 != v7;
FuzzerInjectionPoint(6);
        return v7;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f4.toString = f4;
FuzzerInjectionPoint(9);
    return f4.toString();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
const v12 = f0();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0(v12, f0, v12);
FuzzerInjectionPoint(15);