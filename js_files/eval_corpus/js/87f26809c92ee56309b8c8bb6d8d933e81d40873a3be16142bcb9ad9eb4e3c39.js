
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    for (let [i8, i9] = (() => {
FuzzerInjectionPoint(5);
            let v5 = 10;
FuzzerInjectionPoint(6);
            return [0, v5 >= v5--];
FuzzerInjectionPoint(7);
        })();

        i9 === i9, i8;

        ) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(15);
f3();