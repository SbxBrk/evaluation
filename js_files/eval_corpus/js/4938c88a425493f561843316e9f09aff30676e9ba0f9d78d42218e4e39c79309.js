
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    for (let i4 = 0, i5 = 10;

        i5;

        (() => {
FuzzerInjectionPoint(5);
            let v9 = ([4,-61572,9,1957989437,1073741824,128,-2]).pop();
FuzzerInjectionPoint(6);
            v9--;
FuzzerInjectionPoint(7);
            i5--;
FuzzerInjectionPoint(8);
        })()) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return a1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();