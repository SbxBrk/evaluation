
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 10;
FuzzerInjectionPoint(2);
v1++;
FuzzerInjectionPoint(3);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
    switch (2) {

        case v1:
FuzzerInjectionPoint(6);
            break;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return f3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f3(f3, 2, v1);
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(13);
f3();