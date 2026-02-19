
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    ([-1.7976931348623157e+308,3.9057291015670597,-2.0,8.967077158478727,-372963.5471694883,-1000000.0,-953.4816129683481,-510052.8882779016,1000000000000.0,-0.8199139420072488])[2] >> -38163;
FuzzerInjectionPoint(3);
    return -38163;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f0();
FuzzerInjectionPoint(6);
f0();
FuzzerInjectionPoint(7);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);