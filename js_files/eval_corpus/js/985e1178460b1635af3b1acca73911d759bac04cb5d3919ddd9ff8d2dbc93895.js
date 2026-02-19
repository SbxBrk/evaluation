
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 0.6605149937330983;
FuzzerInjectionPoint(2);
v1++;
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(5);
        ~a5;
FuzzerInjectionPoint(6);
        return a5;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f4(-9223372036854775808n);
FuzzerInjectionPoint(9);
    return f4(v1);
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);