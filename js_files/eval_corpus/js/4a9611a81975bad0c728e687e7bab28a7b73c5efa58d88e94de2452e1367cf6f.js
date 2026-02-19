
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    for (let [i5, i6] = (() => {
FuzzerInjectionPoint(5);
            let v3 = 10;
FuzzerInjectionPoint(6);
            v3--;
FuzzerInjectionPoint(7);
            return [0, C0];
FuzzerInjectionPoint(8);
        })();

        ([4,-61572,9,1957989437,1073741824,128,-2])[i5], i5;

        ) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return f1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(17);
f1();