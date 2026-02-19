
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    const v3 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(5);
    const v4 = [54984];
FuzzerInjectionPoint(6);
    v3.concat(...v4, ...v4, ...v3);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);